import assert from "node:assert/strict";
import { once } from "node:events";
import { describe, it } from "node:test";
import app from "../app.js";

describe("unknown API route", () => {
  it("returns a structured 404 response", async () => {
    const server = app.listen(0, "127.0.0.1");

    try {
      await once(server, "listening");

      const address = server.address();
      assert.ok(address && typeof address !== "string");

      const response = await fetch(
        `http://127.0.0.1:${address.port}/api/not-a-real-route`
      );
      const body = await response.json() as {
        status: string;
        message: string;
      };

      assert.equal(response.status, 404);
      assert.equal(body.status, "error");
      assert.match(body.message, /not found/i);
    } finally {
      server.close();
      await once(server, "close");
    }
  });
});
