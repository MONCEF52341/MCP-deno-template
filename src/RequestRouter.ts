import { JsonRpcRequest } from "@/types/jsonRpc.ts";

import { Initialize } from "@/initializer/init.ts";
import { PromptGet } from "@prompts/promptGet.ts";
import { PromptList } from "@prompts/promptsList.ts";
import { ResourceList } from "@resources/resourceList.ts";
import { ResourceRead } from "@resources/resourceRead.ts";
import { ToolCall } from "@tools/toolsCall.ts";
import { ToolList } from "@tools/toolsList.ts";
import { Ping } from "@utilities/ping.ts";
import { jsonRpcResponse } from "@utilities/responseHandler.ts";
import { Context } from "jsr:@hono/hono";

const handlers: Record<
  string,
  (
    c: Context,
    request: JsonRpcRequest,
    params: Record<string, unknown>,
  ) => Response
> = {
  "initialize": (c, request) =>
    jsonRpcResponse(c, Initialize(request), request.id),
  "ping": (c, request) => jsonRpcResponse(c, Ping(request), request.id),
  "resources/list": (c, request) =>
    jsonRpcResponse(c, ResourceList(), request.id),
  "resources/read": (c, request, params) =>
    jsonRpcResponse(c, ResourceRead(request, params.uri as string), request.id),
  "tools/list": (c, request) => jsonRpcResponse(c, ToolList(), request.id),
  "tools/call": (c, request, params) =>
    jsonRpcResponse(
      c,
      ToolCall(
        request,
        params.name as string,
        params.arguments as Record<string, unknown>,
      ),
      request.id,
    ),
  "prompts/list": (c, request) => jsonRpcResponse(c, PromptList(), request.id),
  "prompts/get": (c, request, params) =>
    jsonRpcResponse(
      c,
      PromptGet(
        request,
        params.name as string,
        params.arguments as Record<string, unknown>,
      ),
      request.id,
    ),
};

export const RequestRouter = async (c: Context) => {
  const request: JsonRpcRequest = await c.req.json();
  const { method, params } = request;

  const handler = handlers[method];

  if (handler) {
    return handler(c, request, params);
  }

  return c.json([]);
};
