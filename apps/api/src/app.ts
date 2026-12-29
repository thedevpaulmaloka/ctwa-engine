import { Hono } from "hono";

// Routes only. The server starts in server.ts, so tests can import `app`
// without opening a port.
export const app = new Hono();

// Lets the hosting platform check that the process is up.
app.get("/health", (c) => c.json({ status: "ok" }));
