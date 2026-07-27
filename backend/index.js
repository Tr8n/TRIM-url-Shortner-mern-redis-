import express from "express";
import dotenv from "dotenv";
import redisClient from "./config/redis.js";
import { connectDB } from "./config/Db.js";
import authRoutes from "./route/authRoutes.js";
import urlRoutes from "./route/urlRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend/dist")));

// Register User Authentication routes (Signup / Login)
app.use("/api/auth", authRoutes);

// Register URL Shortener routes
app.use("/api/url", urlRoutes);

app.get("/", (req, res) => {
  res.send("<div>Hello from the server</div>");
});
app.get("/test", async (req, res) => { 

  await redisClient.set("name", "Siddhant");

  const value = await redisClient.get("name");
console.log("Value from Redis:", value);
});

// Fallback function to serve React frontend SPA for non-API routes
app.get(/.*/, (req, res, next) => {
  if (req.path.startsWith("/api")) {
    return next();
  }
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

async function startServer() {
  try {
    await connectDB();
    await redisClient.connect();
    console.log("Redis Connected");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();