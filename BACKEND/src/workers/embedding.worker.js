import { Worker } from "bullmq";

import redisConnection from "../config/redis.js";

import Resume from "../modules/resumes/resume.model.js";

import { createEmbedding } from "../services/vector.service.js";

const worker = new Worker(
  "embedding-processing",

  async (job) => {
    try {
      const { resumeId, resumeText } = job.data;

      console.log("Generating embedding...");

      const embedding = await createEmbedding(resumeText);

      await Resume.findByIdAndUpdate(resumeId, {
        embedding,
      });

      console.log("Embedding generated");
    } catch (error) {
      console.log(error);
    }
  },

  {
    connection: redisConnection,
  },
);

export default worker;
