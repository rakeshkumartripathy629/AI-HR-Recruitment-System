import { Worker } from "bullmq";

import redisConnection from "../config/redis.js";

import Resume from "../modules/resumes/resume.model.js";

import { generateATSAnalysis } from "../modules/ats/ats.engine.js";

const worker = new Worker(
  "ats-processing",

  async (job) => {
    try {
      const {
        resumeId,
        jobDescription,
      } = job.data;

      console.log(
        "Running ATS..."
      );

      const resume =
        await Resume.findById(
          resumeId
        );

      const result =
        await generateATSAnalysis(
          resume.parsedData,
          jobDescription
        );

      console.log(
        "ATS Completed"
      );

      console.log(result);
    } catch (error) {
      console.log(error);
    }
  },

  {
    connection:
      redisConnection,
  }
);

export default worker;