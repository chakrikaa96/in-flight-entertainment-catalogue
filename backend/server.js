const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const itemRoutes = require("./routes/itemRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
const MONGO_URI = process.env.MONGO_URI;

app.use(
  cors({
    origin: [CLIENT_URL, "http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "SkyFlix Backend Running", mongo: mongoose.connection.readyState === 1 ? "connected" : "not connected" });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, mongoConnected: mongoose.connection.readyState === 1 });
});

app.use("/api/items", itemRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(err.status || 500).json({ message: err.message || "Internal server error" });
});

async function startServer() {
  try {
    if (!MONGO_URI) {
      console.warn("⚠️ MONGO_URI is missing. Add it in backend/.env to enable MongoDB.");
    } else {
      await mongoose.connect(MONGO_URI, {
        serverSelectionTimeoutMS: 10000,
      });
      console.log("✅ MongoDB Connected");
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    console.error("Check your MongoDB Atlas password, IP whitelist, and database user permissions.");
    process.exit(1);
  }
}

startServer();
