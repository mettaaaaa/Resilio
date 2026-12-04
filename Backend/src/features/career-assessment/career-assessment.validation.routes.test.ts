import assert from "node:assert/strict";
import { once } from "node:events";
import jwt from "jsonwebtoken";
import { describe, it } from "node:test";
import app from "../../app.js";
import { env } from "../../config/env.js";

describe("POST /api/career-assessments", () => {
  it("returns a validation error for an invalid request body", async () => {
    const server = app.listen(0, "127.0.0.1");

    try {
      await once(server, "listening");

      const address = server.address();
      assert.ok(address && typeof address !== "string");

      const token = jwt.sign({ sub: "test-user" }, env.JWT_SECRET);
      const response = await fetch(
        `http://127.0.0.1:${address.port}/api/career-assessments`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ skillRelevance: 99 }),
        }
      );
      const body = await response.json() as {
        status: string;
        message: string;
        errors?: unknown[];
      };

      assert.equal(response.status, 400);
      assert.equal(body.status, "error");
      assert.equal(body.message, "Validation failed");
      assert.ok(Array.isArray(body.errors));
      assert.ok(body.errors.length > 0);
    } finally {
      server.close();
      await once(server, "close");
    }
  });
});