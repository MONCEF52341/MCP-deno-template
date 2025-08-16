import { assertEquals } from "jsr:@std/assert";
import { ResourceRead } from "@resources/resourceRead.ts";

Deno.test("ResourceRead function returns the main.rs resource", () => {
  const mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "resources/read",
    params: { uri: "file:///project/src/main.rs" },
  };
  const result = ResourceRead(mockRequest, "file:///project/src/main.rs");

  assertEquals(result, {
    "contents": [
      {
        "uri": "file:///project/src/main.rs",
        "name": "main.rs",
        "title": "Rust Software Application Main File",
        "mimeType": "text/x-rust",
        "text": 'fn main() {\n    println!("Hello world!");\n}',
      },
    ],
  });
});

Deno.test("ResourceRead function returns not found for unknown resource", () => {
  const mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "resources/read",
    params: { uri: "file:///project/src/unknown.ts" },
  };
  const result = ResourceRead(mockRequest, "file:///project/src/unknown.ts");

  assertEquals(result, {
    "contents": [
      {
        "uri": "file:///project/src/unknown.ts",
        "name": "",
        "title": "Resource not found",
        "mimeType": "text/plain",
        "text": "Resource 'file:///project/src/unknown.ts' not found.",
      },
    ],
  });
});
