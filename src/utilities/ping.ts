import { JsonRpcRequest } from "@/types/jsonRpc.ts";
import { metrics } from "npm:@opentelemetry/api";

const meter = metrics.getMeter("mcp-server-ping");
const pingCounter = meter.createCounter("ping_requests_total", {
  description: "Total number of ping requests",
});

export const Ping = (_request: JsonRpcRequest): Record<string, unknown> => {
  return {};
};
