import assert from "node:assert/strict";
import { once } from "node:events";
import { describe, it } from "node:test";
import app from "../../app.js";

describe("GET /api/auth/me", () => {
  it("rejects a request without a token", async () => {
    const server = app.listen(0, "127.0.0.1");

    try {
      await once(server, "listening");

      const address = server.address();
      assert.ok(address && typeof address !== "string");

      const response = await fetch(
        `http://127.0.0.1:${address.port}/api/auth/me`
      );
      const body = await response.json() as {
        status: string;
        message: string;
      };

      assert.equal(response.status, 401);
      assert.equal(body.status, "error");
      assert.equal(body.message, "Token not provided");
    } finally {
      server.close();
      await once(server, "close");
    }
  });

  it("rejects an invalid token", async () => {
    const server = app.listen(0, "127.0.0.1");

    try {
      await once(server, "listening");

      const address = server.address();
      assert.ok(address && typeof address !== "string");

      const response = await fetch(
        `http://127.0.0.1:${address.port}/api/auth/me`,
        {
          headers: { Authorization: "Bearer invalid-token" },
        }
      );
      const body = await response.json() as {
        status: string;
        message: string;
      };

      assert.equal(response.status, 401);
      assert.equal(body.status, "error");
      assert.equal(body.message, "Invalid or expired token");
    } finally {
      server.close();
      await once(server, "close");
    }
  });
});