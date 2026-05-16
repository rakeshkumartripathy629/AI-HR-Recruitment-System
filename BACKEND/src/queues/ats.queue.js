import { Queue } from "bullmq";

import redisConnection from "../config/redis.js";

const atsQueue = new Queue(
  "ats-processing",
  {
    connection:
      redisConnection,
  }
);

export default atsQueue;