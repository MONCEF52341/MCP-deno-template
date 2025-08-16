import { JsonRpcRequest } from "@/types/jsonRpc.ts";

export const codeReviewPromptHandler = (
  _request: JsonRpcRequest,
  args: Record<string, unknown>,
): Record<string, unknown> => {
  return {
    "description": "Code review prompt",
    "messages": [
      {
        "role": "user",
        "content": {
          "type": "text",
          "text": `Please review this Python code:\n${args.code}`,
        },
      },
    ],
  };
};
