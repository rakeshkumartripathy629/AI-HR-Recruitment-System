import dotenv from "dotenv";

dotenv.config();

import Redis from "ioredis";

const redisConnection = new Redis({
  host: process.env.REDIS_HOST,

  port: Number(process.env.REDIS_PORT),

  password: process.env.REDIS_PASSWORD,

  maxRetriesPerRequest: null,
});

redisConnection.on("connect", () => {
  console.log("✅ Redis Connected");
});

redisConnection.on("error", (err) => {
  console.log("❌ Redis Error:", err.message);
});

export default redisConnection;
