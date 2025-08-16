import { Hono } from "jsr:@hono/hono";
import { RequestRouter } from "@/RequestRouter.ts";

const routes = new Hono();

routes.post("/mcp", RequestRouter);

export default routes;
