import { JsonRpcRequest } from "@/types/jsonRpc.ts";
import { getWeatherToolHandler } from "@tools/handlers/getWeather.ts";

const toolHandlers: Record<
  string,
  (
    _request: JsonRpcRequest,
    args: Record<string, unknown>,
  ) => Record<string, unknown>
> = {
  "get_weather": getWeatherToolHandler,
};

export const ToolCall = (
  _request: JsonRpcRequest,
  name: string,
  args: Record<string, unknown>,
): Record<string, unknown> => {
  const handler = toolHandlers[name];
  if (handler) {
    return handler(_request, args);
  }
  return {
    "content": [
      {
        "type": "text",
        "text": `Tool '${name}' not found.`,
      },
    ],
    "isError": true,
  };
};
