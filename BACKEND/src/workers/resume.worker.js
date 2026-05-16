import mongoose from "mongoose";

import { Worker } from "bullmq";

import redisConnection from "../config/redis.js";

import { parsePDF } from "../services/pdf.service.js";

import { extractResumeData } from "../modules/resumes/resume.parser.js";

import { createEmbedding } from "../services/vector.service.js";

import Resume from "../modules/resumes/resume.model.js";

// import { sendNotification } from "../modules/notifications/notification.service.js";

console.log("Mongoose State:", mongoose.connection.readyState);

const worker = new Worker(
  "resume-processing",

  async (job) => {
    try {
      const { filePath, userId } = job.data;

      console.log("Processing Resume...");

      console.log("Mongo State Inside Job:", mongoose.connection.readyState);

      const resumeText = await parsePDF(filePath);

      const parsedData = await extractResumeData(resumeText);

      const embedding = await createEmbedding(resumeText);

      await Resume.create({
        candidateId: userId,

        resumeUrl: filePath,

        parsedData,

        embedding,
      });

      // sendNotification(
      //   userId.toString(),

      //   "resume-processed",

      //   {
      //     message: "Resume processed successfully",
      //   },
      // );

      console.log("Resume processed successfully");
    } catch (error) {
      console.log(error);
    }
  },

  {
    connection: redisConnection,
  },
);

export default worker;
