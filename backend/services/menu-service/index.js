require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const connectDB = require("../../shared/db")(mongoose);
const errorMiddleware = require("../../shared/errorMiddleware");
const routes = require("./routes");
const { seedMenuIfEmpty, syncMenuImages } = require("./seed");

process.env.SERVICE_NAME = "menu-service";
const PORT = process.env.MENU_SERVICE_PORT || 5001;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "menu-service", status: "ok" });
});

app.use("/", routes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found", service: "menu-service" });
});

app.use(errorMiddleware);

const start = async () => {
  // Brief delay so Atlas is not hit by all 4 services at the exact same moment
  await new Promise((r) => setTimeout(r, 1500));
  await connectDB(process.env.MONGODB_URI, "menu-service");
  await seedMenuIfEmpty();
  await syncMenuImages();
  app.listen(PORT, () => {
    console.log(`[menu-service] http://localhost:${PORT}`);
  });
};

start().catch((err) => {
  console.error("[menu-service] Failed to start:", err.message);
  process.exit(1);
});
