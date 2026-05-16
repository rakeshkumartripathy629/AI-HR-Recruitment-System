import { Queue } from "bullmq";

import redisConnection from "../config/redis.js";

const embeddingQueue =
  new Queue(
    "embedding-processing",
    {
      connection:
        redisConnection,
    }
  );

export default embeddingQueue;