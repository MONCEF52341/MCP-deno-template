import { JsonRpcRequest } from "@/types/jsonRpc.ts";
import { codeReviewPromptHandler } from "@prompts/handlers/codeReview.ts";

const promptHandlers: Record<
  string,
  (
    request: JsonRpcRequest,
    args: Record<string, unknown>,
  ) => Record<string, unknown>
> = {
  "code_review": codeReviewPromptHandler,
};

export const PromptGet = (
  request: JsonRpcRequest,
  name: string,
  args: Record<string, unknown>,
): Record<string, unknown> => {
  const handler = promptHandlers[name];
  if (handler) {
    return handler(request, args);
  }
  return {
    "description": `Prompt '${name}' not found.`, // Fallback description
    "messages": [
      {
        "role": "user",
        "content": {
          "type": "text",
          "text": `Prompt '${name}' not found.`,
        },
      },
    ],
  };
};
