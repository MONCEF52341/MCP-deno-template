import { assertEquals } from "jsr:@std/assert";
import { ResourceList } from "@resources/resourceList.ts";

Deno.test("ResourceList function returns a list of resources", () => {
  const _mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "resources/list",
    params: {},
  };
  const result = ResourceList();

  assertEquals(result, {
    "resources": [
      {
        "uri": "file:///project/src/main.rs",
        "name": "main.rs",
        "title": "Rust Software Application Main File",
        "description": "Primary application entry point",
        "mimeType": "text/x-rust",
      },
    ],
    "nextCursor": "next-page-cursor",
  });
});
