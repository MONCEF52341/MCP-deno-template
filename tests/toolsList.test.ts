import { assertEquals } from "jsr:@std/assert";
import { ToolList } from "@tools/toolsList.ts";

Deno.test("ToolList function returns a list of tools", () => {
  const _mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "tools/list",
    params: {},
  };
  const result = ToolList();

  assertEquals(result, {
    "tools": [
      {
        "name": "get_weather",
        "title": "Weather Information Provider",
        "description": "Get current weather information for a location",
        "inputSchema": {
          "type": "object",
          "properties": {
            "location": {
              "type": "string",
              "description": "City name or zip code",
            },
          },
          "required": ["location"],
        },
      },
    ],
    "nextCursor": "next-page-cursor",
  });
});
