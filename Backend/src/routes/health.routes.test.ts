import assert from "node:assert/strict";
import { once } from "node:events";
import { describe, it } from "node:test";
import app from "../app.js";

describe("GET /api/health", () => {
  it("returns the backend health status", async () => {
    const server = app.listen(0, "127.0.0.1");

    try {
      await once(server, "listening");

      const address = server.address();
      assert.ok(address && typeof address !== "string");

      const response = await fetch(
        `http://127.0.0.1:${address.port}/api/health`
      );
      const body = await response.json() as {
        status: string;
        service: string;
      };

      assert.equal(response.status, 200);
      assert.equal(body.status, "OK");
      assert.equal(body.service, "Resilio Backend");
    } finally {
      server.close();
      await once(server, "close");
    }
  });
});