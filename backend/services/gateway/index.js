require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });
const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");

process.env.SERVICE_NAME = "api-gateway";
const PORT = process.env.GATEWAY_PORT || process.env.PORT || 5000;

const MENU_URL = process.env.MENU_SERVICE_URL || "http://127.0.0.1:5001";
const AUTH_URL = process.env.AUTH_SERVICE_URL || "http://127.0.0.1:5002";
const ORDER_URL = process.env.ORDER_SERVICE_URL || "http://127.0.0.1:5003";
const CONTACT_URL = process.env.CONTACT_SERVICE_URL || "http://127.0.0.1:5004";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
  })
);

const proxyOpts = (target, pathRewrite) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite,
    on: {
      error: (err, req, res) => {
        console.error("[gateway] proxy error:", err.message);
        if (!res.headersSent) {
          res.status(503).json({
            message: `Service unavailable. Ensure microservices are running (npm run dev in backend).`,
            detail: err.message,
          });
        }
      },
    },
  });

app.get("/api/health", async (req, res) => {
  const services = [
    { name: "menu", url: `${MENU_URL}/health` },
    { name: "auth", url: `${AUTH_URL}/health` },
    { name: "order", url: `${ORDER_URL}/health` },
    { name: "contact", url: `${CONTACT_URL}/health` },
  ];

  const checks = await Promise.all(
    services.map(async (s) => {
      try {
        const r = await fetch(s.url, { signal: AbortSignal.timeout(3000) });
        const data = await r.json();
        return { service: s.name, status: r.ok ? "ok" : "error", data };
      } catch (err) {
        return { service: s.name, status: "down", error: err.message };
      }
    })
  );

  const allOk = checks.every((c) => c.status === "ok");
  res.status(allOk ? 200 : 503).json({
    status: allOk ? "ok" : "degraded",
    message: "FreshBite API Gateway",
    architecture: "microservices",
    services: checks,
  });
});

app.use("/api/menu", proxyOpts(MENU_URL, { "^/api/menu": "" }));
app.use("/api/auth", proxyOpts(AUTH_URL, { "^/api/auth": "" }));
app.use("/api/orders", proxyOpts(ORDER_URL, { "^/api/orders": "" }));
app.use("/api/contact", proxyOpts(CONTACT_URL, { "^/api/contact": "" }));

app.get("/menu", proxyOpts(MENU_URL, { "^/menu": "" }));

app.use((req, res) => {
  res.status(404).json({ message: "Route not found on API gateway" });
});

app.listen(PORT, () => {
  console.log(`[gateway] http://localhost:${PORT}`);
  console.log("[gateway] Proxies: menu, auth, orders, contact");
});
