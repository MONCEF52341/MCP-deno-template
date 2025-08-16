import { JsonRpcRequest } from "@/types/jsonRpc.ts";

export const Ping = (_request: JsonRpcRequest): Record<string, unknown> => {
  return {};
};
