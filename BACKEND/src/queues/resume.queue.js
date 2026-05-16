import { Queue } from "bullmq";

import redisConnection from "../config/redis.js";

const resumeQueue =
  new Queue(
    "resume-processing",
    {
      connection:
        redisConnection,
    }
  );

export default resumeQueue;