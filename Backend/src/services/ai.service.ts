import { z } from "zod";
import { env } from "../config/env.js";
import { AppError } from "../utils/app-error.js";

const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

type GeminiResponse = {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
};

type GenerateStructuredOptions<T extends z.ZodType> = {
  prompt: string;
  schema: T;
  systemInstruction?: string;
};

export function isAiConfigured() {
  return Boolean(env.GEMINI_API_KEY);
}

export async function generateStructured<T extends z.ZodType>({
  prompt,
  schema,
  systemInstruction,
}: GenerateStructuredOptions<T>): Promise<z.infer<T>> {
  if (!env.GEMINI_API_KEY) {
    throw new AppError(503, "AI service is not configured");
  }

  const jsonSchema = z.toJSONSchema(schema) as Record<string, unknown>;
  delete jsonSchema["$schema"];

  const body = {
    ...(systemInstruction && {
      systemInstruction: { parts: [{ text: systemInstruction }] },
    }),
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      responseJsonSchema: jsonSchema,
    },
  };

  let response: Response;
  try {
    response = await fetch(
      `${GEMINI_BASE_URL}/${env.GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(env.AI_TIMEOUT_MS),
      }
    );
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      throw new AppError(504, "AI service timed out");
    }
    console.error("Gemini request error:", error);
    throw new AppError(502, "AI service is unreachable");
  }

  if (!response.ok) {
    console.error("Gemini request failed with status", response.status);
    if (response.status === 429) {
      throw new AppError(429, "AI rate limit reached, try again later");
    }
    throw new AppError(502, "AI service request failed");
  }

  const data = (await response.json()) as GeminiResponse;
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new AppError(502, "AI service returned an empty response");
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(text);
  } catch {
    throw new AppError(502, "AI service returned invalid JSON");
  }

  const result = schema.safeParse(parsedJson);
  if (!result.success) {
    console.error("AI response failed validation:", result.error.issues);
    throw new AppError(502, "AI response did not match the expected format");
  }

  return result.data;
}