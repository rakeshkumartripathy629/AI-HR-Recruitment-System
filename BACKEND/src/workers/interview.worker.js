import { Worker } from "bullmq";

import redisConnection from "../config/redis.js";

import { evaluateAnswer } from "../modules/interviews/interview.ai.js";

import Interview from "../modules/interviews/interview.model.js";

const worker = new Worker(
  "interview-processing",

  async (job) => {
    try {
      const {
        interviewId,
        question,
        answer,
      } = job.data;

      console.log(
        "Evaluating Answer..."
      );

      const evaluation =
        await evaluateAnswer(
          question,
          answer
        );

      const interview =
        await Interview.findById(
          interviewId
        );

      interview.answers.push({
        question,
        answer,
        evaluation,
      });

      await interview.save();

      console.log(
        "Interview evaluation completed"
      );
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