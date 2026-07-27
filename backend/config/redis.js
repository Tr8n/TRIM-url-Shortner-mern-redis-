import { createClient } from "redis";

const redisClient = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

redisClient.on("connect", () => {
  console.log("Redis Client Connected");
});

redisClient.on("ready", () => {
  console.log("Redis Ready");
});

redisClient.on("error", (err) => {
  console.error("Redis Error:", err);
});

export default redisClient; 