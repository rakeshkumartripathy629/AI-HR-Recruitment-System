import { Queue } from "bullmq";

import redisConnection from "../config/redis.js";

const interviewQueue =
  new Queue(
    "interview-processing",
    {
      connection:
        redisConnection,
    }
  );

export default interviewQueue;