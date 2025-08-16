import { assertEquals } from "jsr:@std/assert";
import { Initialize } from "@initializer/init.ts";

Deno.test("Initialize function returns correct capabilities and server info with mocked env", () => {
  // Mock Deno.env for this test
  const originalEnv = Deno.env.toObject();
  Deno.env.set("PROTOCOL_VERSION", "test-protocol");
  Deno.env.set("SERVER_NAME", "test-server");
  Deno.env.set("SERVER_VERSION", "test-version");

  const mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "initialize",
    params: {},
  };
  const result = Initialize(mockRequest);

  assertEquals(result, {
    "protocolVersion": "test-protocol",
    "capabilities": {
      "tools": {
        "listChanged": true,
      },
      "resources": {
        "listChanged": true,
      },
      "prompts": {
        "listChanged": true,
      },
    },
    "serverInfo": {
      "name": "test-server",
      "version": "test-version",
    },
  });

  // Restore original Deno.env
  for (const key in originalEnv) {
    Deno.env.set(key, originalEnv[key]);
  }
  for (const key in Deno.env.toObject()) {
    if (!(key in originalEnv)) {
      Deno.env.delete(key);
    }
  }
});

Deno.test("Initialize function uses default values when env vars are not set", () => {
  // Clear Deno.env for this test
  const originalEnv = Deno.env.toObject();
  Deno.env.delete("PROTOCOL_VERSION");
  Deno.env.delete("SERVER_NAME");
  Deno.env.delete("SERVER_VERSION");

  const mockRequest = {
    jsonrpc: "2.0" as const,
    id: "2",
    method: "initialize",
    params: {},
  };
  const result = Initialize(mockRequest);

  assertEquals(result, {
    "protocolVersion": "2025-06-18",
    "capabilities": {
      "tools": {
        "listChanged": true,
      },
      "resources": {
        "listChanged": true,
      },
      "prompts": {
        "listChanged": true,
      },
    },
    "serverInfo": {
      "name": "example-server",
      "version": "1.0.0",
    },
  });

  // Restore original Deno.env
  for (const key in originalEnv) {
    Deno.env.set(key, originalEnv[key]);
  }
  for (const key in Deno.env.toObject()) {
    if (!(key in originalEnv)) {
      Deno.env.delete(key);
    }
  }
});
