const path = require("path");
const fs = require("fs");
const express = require("express");

// Load .env if present (Node.js >= 20.12)
const envPath = path.join(__dirname, ".env");
if (typeof process.loadEnvFile === "function" && fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

const app = express();
const PORT = process.env.PORT || 3000;
const distDir = path.join(__dirname, "dist");

// Optional server-side proxy routes to avoid CORS issues in production
app.get("/api/restaurants", async (_req, res) => {
  const apiUrl = process.env.RESTAURANT_API_URL;
  if (!apiUrl) {
    return res
      .status(503)
      .json({ error: "RESTAURANT_API_URL is not configured on the server." });
  }

  try {
    const response = await fetch(apiUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json",
      },
    });
    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: `Upstream API returned ${response.status}` });
    }
    const data = await response.json();
    return res.json(data);
  } catch {
    return res
      .status(502)
      .json({ error: "Failed to fetch restaurants from upstream API." });
  }
});

app.get("/api/menu/:resId", async (req, res) => {
  const menuBaseUrl = process.env.MENU_API_URL;
  if (!menuBaseUrl) {
    return res
      .status(503)
      .json({ error: "MENU_API_URL is not configured on the server." });
  }

  try {
    const targetUrl = `${menuBaseUrl}${encodeURIComponent(req.params.resId)}`;
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json",
      },
    });
    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: `Upstream API returned ${response.status}` });
    }
    const data = await response.json();
    return res.json(data);
  } catch {
    return res
      .status(502)
      .json({ error: "Failed to fetch menu from upstream API." });
  }
});

if (!fs.existsSync(distDir)) {
  console.warn(
    "Warning: dist/ folder not found. Run `npm run build` before `npm run serve`.",
  );
}

app.use(express.static(distDir));

// Express 5 SPA fallback for client-side routes (/about, /contact, /restaurants/:resId)
app.get("/{*splat}", (_req, res) => {
  const indexFile = path.join(distDir, "index.html");
  if (!fs.existsSync(indexFile)) {
    return res
      .status(404)
      .send("Build output not found. Run `npm run build` first.");
  }
  return res.sendFile(indexFile);
});

app.listen(PORT, () => {
  console.log(`Foodify server running at http://localhost:${PORT}`);
});
