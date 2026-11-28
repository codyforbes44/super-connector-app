import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/version")({
  server: { handlers: { GET: () => Response.json({ version: "review-a-2026-11-28.1" }, { headers: { "Cache-Control": "no-store" } }) } },
});