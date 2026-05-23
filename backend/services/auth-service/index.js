require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const connectDB = require("../../shared/db")(mongoose);
const errorMiddleware = require("../../shared/errorMiddleware");
const routes = require("./routes");

process.env.SERVICE_NAME = "auth-service";
const PORT = process.env.AUTH_SERVICE_PORT || 5002;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "auth-service", status: "ok" });
});

app.use("/", routes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found", service: "auth-service" });
});

app.use(errorMiddleware);

const start = async () => {
  await connectDB(process.env.MONGODB_URI, "auth-service");
  app.listen(PORT, () => {
    console.log(`[auth-service] http://localhost:${PORT}`);
  });
};

start().catch((err) => {
  console.error("[auth-service] Failed to start:", err.message);
  process.exit(1);
});
