import { assertEquals } from "jsr:@std/assert";
import { PromptGet } from "@prompts/promptGet.ts";

Deno.test("PromptGet function returns the code_review prompt", () => {
  const mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "prompts/get",
    params: {
      name: "code_review",
      arguments: { code: "console.log('hello')" },
    },
  };
  const result = PromptGet(mockRequest, "code_review", {
    code: "console.log('hello')",
  });

  assertEquals(result, {
    "description": "Code review prompt",
    "messages": [
      {
        "role": "user",
        "content": {
          "type": "text",
          "text": `Please review this Python code:\nconsole.log('hello')`,
        },
      },
    ],
  });
});

Deno.test("PromptGet function returns not found for unknown prompt", () => {
  const mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "prompts/get",
    params: { name: "unknown_prompt", arguments: {} },
  };
  const result = PromptGet(mockRequest, "unknown_prompt", {});

  assertEquals(result, {
    "description": "Prompt 'unknown_prompt' not found.",
    "messages": [
      {
        "role": "user",
        "content": {
          "type": "text",
          "text": "Prompt 'unknown_prompt' not found.",
        },
      },
    ],
  });
});
