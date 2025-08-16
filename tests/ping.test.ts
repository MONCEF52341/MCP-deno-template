import { assertEquals } from "jsr:@std/assert";
import { Ping } from "@utilities/ping.ts";

Deno.test("Ping function returns an empty object", () => {
  const mockRequest = {
    jsonrpc: "2.0" as const,
    id: "1",
    method: "ping",
    params: {},
  };
  const result = Ping(mockRequest);
  assertEquals(result, {});
});
