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
import { trace } from "npm:@opentelemetry/api";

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
  // Start a span for the incoming request
  const tracer = trace.getTracer("mcp-server-router");
  return tracer.startActiveSpan("RequestRouter", async (span) => {
    try {
      const request: JsonRpcRequest = await c.req.json();
      const { method, params } = request;

      span.setAttribute("rpc.method", method); // Add attribute for the method

      const handler = handlers[method];

      if (handler) {
        // Start a sub-span for the specific handler
        return tracer.startActiveSpan(`handler-${method}`, async (handlerSpan) => {
          try {
            const response = handler(c, request, params);
            handlerSpan.setStatus({ code: 1 /* SpanStatusCode.OK */ }); // Set status to OK
            return response;
          } catch (error) {
            handlerSpan.setStatus({ code: 2 /* SpanStatusCode.ERROR */, message: error.message }); // Set status to ERROR
            throw error;
          } finally {
            handlerSpan.end();
          }
        });
      }

      const response = c.json([]);
      span.setStatus({ code: 1 /* SpanStatusCode.OK */ }); // Set status to OK
      return response;
    } catch (error) {
      span.setStatus({ code: 2 /* SpanStatusCode.ERROR */, message: error.message }); // Set status to ERROR
      throw error;
    } finally {
      span.end();
    }
  });
};
