import { serve } from "@hono/node-server";
import { loadConfig } from "@ctwa/config";
import { app } from "./app.ts";

// Load config before serving, so bad settings stop the process immediately.
const config = loadConfig(process.env);

serve(
  {
    fetch: app.fetch,
    port: config.PORT,
  },
  (info) => {
    console.log(`API listening on http://localhost:${info.port}`);
  },
);
