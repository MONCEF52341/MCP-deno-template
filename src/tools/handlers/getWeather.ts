import { JsonRpcRequest } from "@/types/jsonRpc.ts";

export const getWeatherToolHandler = (
  _request: JsonRpcRequest,
  args: Record<string, unknown>,
): Record<string, unknown> => {
  return {
    "content": [
      {
        "type": "text",
        "text":
          `Current weather in ${args.location}:\nTemperature: 72°F\nConditions: Partly cloudy`,
      },
    ],
    "isError": false,
  };
};
