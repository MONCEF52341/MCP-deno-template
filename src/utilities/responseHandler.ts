import { Context } from "jsr:@hono/hono";

export const jsonRpcResponse = (
  c: Context,
  result: Record<string, unknown>,
  id: string | number | null,
) => {
  return c.json({
    jsonrpc: "2.0",
    id,
    result,
  });
};
