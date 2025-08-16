import { assertEquals } from "jsr:@std/assert";
import { PromptList } from "@prompts/promptsList.ts";

Deno.test("PromptList function returns a list of prompts", () => {
  const _mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "prompts/list",
    params: {},
  };
  const result = PromptList();

  assertEquals(result, {
    "prompts": [
      {
        "name": "code_review",
        "title": "Request Code Review",
        "description":
          "Asks the LLM to analyze code quality and suggest improvements",
        "arguments": [
          {
            "name": "code",
            "description": "The code to review",
            "required": true,
          },
        ],
      },
    ],
    "nextCursor": "next-page-cursor",
  });
});
