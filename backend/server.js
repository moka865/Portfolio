const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

// ─── Feature Routers ────────────────────────────────────────────────────────

const profileRoutes = require("./profile");
const projectRoutes = require("./project");
const skillRoutes = require("./skills");
const socialRoutes = require("./social");
const contactRoutes = require("./contact");
const uploadRoutes = require("./uploads");

// ─── Express App ────────────────────────────────────────────────────────────

const app = express();

// ─── Global Middleware ──────────────────────────────────────────────────────

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static serving of the /uploads directory
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ─── Route Mounting ─────────────────────────────────────────────────────────

app.use("/api/profile", profileRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/socials", socialRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/upload", uploadRoutes);

// ─── Health Check ───────────────────────────────────────────────────────────

app.get("/", (req, res) => {
  res.json({ message: "Portfolio API is running" });
});

// ─── Global Error Handler ───────────────────────────────────────────────────

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

// ─── Database Connection & Server Start ─────────────────────────────────────

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/portfolio";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error(`Database Connection Error: ${error.message}`);
    process.exit(1);
  });
