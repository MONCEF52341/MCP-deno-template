import { assertEquals } from "jsr:@std/assert";
import { RequestRouter } from "@/RequestRouter.ts";
import { Context } from "jsr:@hono/hono";

import { JsonRpcRequest } from "@/types/jsonRpc.ts";

// Mock the Hono Context object
const mockContext = (requestBody: JsonRpcRequest): Context => {
  return {
    req: {
      json: () => requestBody,
    },
    json: (data: Record<string, unknown> | Record<string, unknown>[]) => ({
      json: () => data,
    }), // Simplified mock for c.json
  } as unknown as Context;
};

Deno.test("RequestRouter handles initialize method", async () => {
  // Mock Deno.env for this test
  const originalEnv = Deno.env.toObject();
  Deno.env.set("PROTOCOL_VERSION", "test-protocol");
  Deno.env.set("SERVER_NAME", "test-server");
  Deno.env.set("SERVER_VERSION", "test-version");

  const requestBody = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "initialize",
    params: {},
  };
  const c = mockContext(requestBody);
  const result = await RequestRouter(c);

  assertEquals(await result.json(), {
    jsonrpc: "2.0",
    id: "1",
    result: {
      protocolVersion: "test-protocol",
      capabilities: {
        tools: { listChanged: true },
        resources: { listChanged: true },
        prompts: { listChanged: true },
      },
      serverInfo: { name: "test-server", version: "test-version" },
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

Deno.test("RequestRouter handles ping method", async () => {
  const requestBody = {
    jsonrpc: "2.0" as const,
    id: "2",
    method: "ping",
    params: {},
  };
  const c = mockContext(requestBody);
  const result = await RequestRouter(c);

  assertEquals(await result.json(), {
    jsonrpc: "2.0",
    id: "2",
    result: {},
  });
});

Deno.test("RequestRouter handles resources/list method", async () => {
  const requestBody = {
    jsonrpc: "2.0" as const,
    id: "3",
    method: "resources/list",
    params: {},
  };
  const c = mockContext(requestBody);
  const result = await RequestRouter(c);

  assertEquals(await result.json(), {
    jsonrpc: "2.0",
    id: "3",
    result: {
      resources: [
        {
          uri: "file:///project/src/main.rs",
          name: "main.rs",
          title: "Rust Software Application Main File",
          description: "Primary application entry point",
          mimeType: "text/x-rust",
        },
      ],
      nextCursor: "next-page-cursor",
    },
  });
});

Deno.test("RequestRouter handles resources/read method", async () => {
  const requestBody = {
    jsonrpc: "2.0" as const,
    id: "4",
    method: "resources/read",
    params: { uri: "file:///project/src/main.rs" },
  };
  const c = mockContext(requestBody);
  const result = await RequestRouter(c);

  assertEquals(await result.json(), {
    jsonrpc: "2.0",
    id: "4",
    result: {
      contents: [
        {
          uri: "file:///project/src/main.rs",
          name: "main.rs",
          title: "Rust Software Application Main File",
          mimeType: "text/x-rust",
          text: 'fn main() {\n    println!("Hello world!");\n}',
        },
      ],
    },
  });
});

Deno.test("RequestRouter handles tools/list method", async () => {
  const requestBody = {
    jsonrpc: "2.0" as const,
    id: "5",
    method: "tools/list",
    params: {},
  };
  const c = mockContext(requestBody);
  const result = await RequestRouter(c);

  assertEquals(await result.json(), {
    jsonrpc: "2.0",
    id: "5",
    result: {
      tools: [
        {
          name: "get_weather",
          title: "Weather Information Provider",
          description: "Get current weather information for a location",
          inputSchema: {
            type: "object",
            properties: {
              location: {
                type: "string",
                description: "City name or zip code",
              },
            },
            required: ["location"],
          },
        },
      ],
      nextCursor: "next-page-cursor",
    },
  });
});

Deno.test("RequestRouter handles tools/call method", async () => {
  const requestBody = {
    jsonrpc: "2.0" as const,
    id: "6",
    method: "tools/call",
    params: { name: "get_weather", arguments: { location: "London" } },
  };
  const c = mockContext(requestBody);
  const result = await RequestRouter(c);

  assertEquals(await result.json(), {
    jsonrpc: "2.0",
    id: "6",
    result: {
      content: [
        {
          type: "text",
          text:
            "Current weather in London:\nTemperature: 72°F\nConditions: Partly cloudy",
        },
      ],
      isError: false,
    },
  });
});

Deno.test("RequestRouter handles prompts/list method", async () => {
  const requestBody = {
    jsonrpc: "2.0" as const,
    id: "7",
    method: "prompts/list",
    params: {},
  };
  const c = mockContext(requestBody);
  const result = await RequestRouter(c);

  assertEquals(await result.json(), {
    jsonrpc: "2.0",
    id: "7",
    result: {
      prompts: [
        {
          name: "code_review",
          title: "Request Code Review",
          description:
            "Asks the LLM to analyze code quality and suggest improvements",
          arguments: [
            {
              name: "code",
              description: "The code to review",
              required: true,
            },
          ],
        },
      ],
      nextCursor: "next-page-cursor",
    },
  });
});

Deno.test("RequestRouter handles prompts/get method", async () => {
  const requestBody = {
    jsonrpc: "2.0" as const,
    id: "8",
    method: "prompts/get",
    params: { name: "code_review", arguments: { code: "console.log('test')" } },
  };
  const c = mockContext(requestBody);
  const result = await RequestRouter(c);

  assertEquals(await result.json(), {
    jsonrpc: "2.0",
    id: "8",
    result: {
      description: "Code review prompt",
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "Please review this Python code:\nconsole.log('test')",
          },
        },
      ],
    },
  });
});

Deno.test("RequestRouter returns empty array for unknown method", async () => {
  const requestBody = {
    jsonrpc: "2.0" as const,
    id: "9",
    method: "unknown_method",
    params: {},
  };
  const c = mockContext(requestBody);
  const result = await RequestRouter(c);

  assertEquals(await result.json(), []);
});
