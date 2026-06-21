// Optional local lead-capture endpoint for development.
//
// Runs a tiny HTTP server that appends submitted leads to `leads.local.json`.
// This is the "writes to a local file in dev" default — it uses NO third-party
// account. For production, point PUBLIC_LEAD_CAPTURE_URL at your own provider
// (Formspree, your CRM, an API route) instead.
//
//   node scripts/lead-dev-server.mjs           # listens on :8788
//   PUBLIC_LEAD_CAPTURE_URL=http://localhost:8788/lead npm run dev   # in another shell
//
import http from "node:http";
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const PORT = process.env.LEAD_PORT || 8788;
const FILE = new URL("../leads.local.json", import.meta.url);

if (!existsSync(FILE)) writeFileSync(FILE, "[]\n");

const server = http.createServer((req, res) => {
  // permissive CORS for local dev only
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }

  if (req.method === "POST" && req.url === "/lead") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      try {
        const lead = JSON.parse(body || "{}");
        const leads = JSON.parse(readFileSync(FILE, "utf8") || "[]");
        leads.push({ ...lead, receivedAt: new Date().toISOString() });
        writeFileSync(FILE, JSON.stringify(leads, null, 2) + "\n");
        console.log("[lead] saved:", lead.email || "(no email)");
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
      } catch (e) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: String(e) }));
      }
    });
    return;
  }
  res.writeHead(404);
  res.end("not found");
});

server.listen(PORT, () => {
  console.log(`Lead dev server on http://localhost:${PORT}/lead  ->  leads.local.json`);
});
