const fs = require("fs");
const path = require("path");

const DEFAULT_URL = "https://getflowerdaily.netlify.app/";

// Read local .env file if it exists (for local testing)
function loadDotEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return {};
  const vars = {};
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    vars[key] = val;
  }
  return vars;
}

const fileEnv = loadDotEnv();
let targetUrl = (process.env.REDIRECT_URL || fileEnv.REDIRECT_URL || DEFAULT_URL).trim();

// Ensure trailing slash and clean display host
if (!targetUrl.endsWith("/")) targetUrl += "/";
const displayHost = targetUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

let html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");

// Replace all hardcoded URLs and the displayed domain text
html = html
  .replaceAll("https://getflowerdaily.netlify.app/", targetUrl)
  .replaceAll("getflowerdaily.netlify.app", displayHost);

const outDir = path.join(__dirname, "dist");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");

console.log(`Built dist/index.html -> redirecting to ${targetUrl}`);