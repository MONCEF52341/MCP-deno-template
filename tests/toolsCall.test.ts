import { assertEquals } from "jsr:@std/assert";
import { ToolCall } from "@tools/toolsCall.ts";

Deno.test("ToolCall function returns weather information for get_weather tool", () => {
  const mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "tools/call",
    params: { name: "get_weather", arguments: { location: "New York" } },
  };
  const result = ToolCall(mockRequest, "get_weather", { location: "New York" });

  assertEquals(result, {
    "content": [
      {
        "type": "text",
        "text":
          "Current weather in New York:\nTemperature: 72°F\nConditions: Partly cloudy",
      },
    ],
    "isError": false,
  });
});

Deno.test("ToolCall function returns tool not found for unknown tool", () => {
  const mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "tools/call",
    params: { name: "unknown_tool", arguments: {} },
  };
  const result = ToolCall(mockRequest, "unknown_tool", {});

  assertEquals(result, {
    "content": [
      {
        "type": "text",
        "text": "Tool 'unknown_tool' not found.",
      },
    ],
    "isError": true,
  });
});
