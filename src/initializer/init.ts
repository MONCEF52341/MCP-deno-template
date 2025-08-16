import { JsonRpcRequest } from "@/types/jsonRpc.ts";

export const Initialize = (
  _request: JsonRpcRequest,
): Record<string, unknown> => {
  return {
    "protocolVersion": Deno.env.get("PROTOCOL_VERSION") || "2025-06-18",
    "capabilities": {
      "tools": {
        "listChanged": true,
      },
      "resources": {
        "listChanged": true,
      },
      "prompts": {
        "listChanged": true,
      },
    },
    "serverInfo": {
      "name": Deno.env.get("SERVER_NAME") || "example-server",
      "version": Deno.env.get("SERVER_VERSION") || "1.0.0",
    },
  };
};
