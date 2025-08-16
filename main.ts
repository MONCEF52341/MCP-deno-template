import { Context, Hono } from "jsr:@hono/hono";

import routes from "@/routes.ts";

export const app = new Hono();

app.get("/", (c: Context) => c.text("Hello, World!"));

app.route("/api/", routes);

// Lancement du serveur
Deno.serve(
  { port: parseInt(Deno.env.get("SERVER_PORT") || "3000") },
  app.fetch,
);
