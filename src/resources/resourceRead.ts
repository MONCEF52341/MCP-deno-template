import { JsonRpcRequest } from "@/types/jsonRpc.ts";
import { mainRsResourceHandler } from "@resources/handlers/mainRs.ts";

const resourceHandlers: Record<
  string,
  (request: JsonRpcRequest, uri: string) => Record<string, unknown>
> = {
  "file:///project/src/main.rs": mainRsResourceHandler,
};

export const ResourceRead = (
  request: JsonRpcRequest,
  uri: string,
): Record<string, unknown> => {
  const handler = resourceHandlers[uri];
  if (handler) {
    return handler(request, uri);
  }
  return {
    "contents": [
      {
        "uri": uri,
        "name": "",
        "title": "Resource not found",
        "mimeType": "text/plain",
        "text": `Resource '${uri}' not found.`,
      },
    ],
  };
};
