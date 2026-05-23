require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const connectDB = require("../../shared/db")(mongoose);
const errorMiddleware = require("../../shared/errorMiddleware");
const routes = require("./routes");

process.env.SERVICE_NAME = "contact-service";
const PORT = process.env.CONTACT_SERVICE_PORT || 5004;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "contact-service", status: "ok" });
});

app.use("/", routes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found", service: "contact-service" });
});

app.use(errorMiddleware);

const start = async () => {
  await connectDB(process.env.MONGODB_URI, "contact-service");
  app.listen(PORT, () => {
    console.log(`[contact-service] http://localhost:${PORT}`);
  });
};

start().catch((err) => {
  console.error("[contact-service] Failed to start:", err.message);
  process.exit(1);
});
