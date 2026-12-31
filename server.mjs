import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
process.chdir(
  new URL(".", import.meta.url).pathname
    .replace(/^\/(.:)/, "$1")
    .split("/")
    .map(decodeURIComponent)
    .join("/"),
);
if (existsSync(".env")) process.loadEnvFile(".env");
const { SPICY_URL, SPICY_KEY } = process.env;
const enabled = Boolean(
  SPICY_KEY && SPICY_URL?.startsWith("https://") && SPICY_URL.includes("{id}"),
);
const files = {
  "/": "index.html",
  "/style.css": "style.css",
  "/app.js": "app.js",
  "/mark.svg": "mark.svg",
};
const types = {
  html: "text/html",
  css: "text/css",
  js: "text/javascript",
  svg: "image/svg+xml",
};
createServer(async (req, res) => {
  const send = (code, body, type = "application/json") => {
    res.writeHead(code, {
      "Content-Type": type + "; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Frame-Options": "DENY",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(body);
  };
  try {
    if (req.headers.host !== "127.0.0.1:8787" || req.method !== "GET")
      return send(403, "{}");
    const path = new URL(req.url, "http://127.0.0.1:8787").pathname;
    if (Object.hasOwn(files, path)) {
      const file = files[path];
      return send(200, readFileSync(file), types[file.split(".").pop()]);
    }
    if (path === "/config") return send(200, JSON.stringify({ enabled }));
    if (
      !enabled ||
      !/^\/lyrics\/[a-zA-Z0-9]{22}$/.test(path) ||
      req.headers["x-pulse"] !== "scan"
    )
      return send(404, "{}");
    // Adapt these fields to the authorized endpoint's specification.
    const response = await fetch(
      SPICY_URL.replace("{id}", path.split("/")[2]),
      {
        headers: { Authorization: "Bearer " + SPICY_KEY },
        redirect: "error",
        signal: AbortSignal.timeout(12000),
      },
    );
    if (!response.ok) return send(response.status, "{}");
    const data = await response.json();
    return send(
      200,
      JSON.stringify({
        source: data.source,
        status: data.status,
        ttml: data.ttml,
      }),
    );
  } catch {
    send(502, "{}");
  }
}).listen(8787, "127.0.0.1", () =>
  console.log("Pulse is running at http://127.0.0.1:8787/"),
);
