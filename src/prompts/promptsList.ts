export const PromptList = (): Record<string, unknown> => {
  return {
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
  };
};
