import { Worker } from "bullmq";

import redisConnection from "../config/redis.js";

import Resume from "../modules/resumes/resume.model.js";

import { parseResume } from "../modules/resumes/resume.parser.js";

// ==========================================
// DUMMY EMBEDDING
// ==========================================

const generateEmbedding = async (text) => {
  return Array.from({ length: 384 }, () => Math.random());
};

// ==========================================
// WORKER
// ==========================================

const resumeWorker = new Worker(
  "resume-processing",

  async (job) => {
    try {
      console.log("========= JOB STARTED =========");

      const { filePath, userId } = job.data;

      // =====================================
      // PARSE RESUME
      // =====================================

      const parsedData = await parseResume(filePath);

      console.log("FINAL PARSED DATA:");

      console.log(parsedData);

      // =====================================
      // EMBEDDING
      // =====================================

      const embedding = await generateEmbedding(JSON.stringify(parsedData));

      // =====================================
      // SAVE DATABASE
      // =====================================

      const resume = await Resume.create({
        candidateId: userId,

        resumeUrl: filePath.replace(/\\/g, "/"),

        parsedData,

        embedding,
      });

      console.log("Resume Saved:", resume._id);

      return resume;
    } catch (error) {
      console.log("WORKER ERROR:");

      console.log(error);

      throw error;
    }
  },

  {
    connection: redisConnection,
  },
);

console.log("✅ Resume Worker Started");

export default resumeWorker;
