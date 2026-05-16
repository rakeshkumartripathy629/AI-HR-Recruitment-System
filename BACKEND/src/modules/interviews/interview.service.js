import Resume from "../resumes/resume.model.js";

import { generateQuestions } from "./interview.questions.js";

import { evaluateAnswer } from "./interview.ai.js";

import { createInterview, findInterviewById } from "./interview.repository.js";

import { sendNotification } from "../notifications/notification.service.js";

export const createInterviewService = async (candidateId, resumeId) => {
  const resume = await Resume.findById(resumeId);

  if (!resume) {
    throw new Error("Resume not found");
  }

  const skills = resume.parsedData.skills?.join(", ");

  const experience = resume.parsedData.experience || "";

  const questions = await generateQuestions(skills, experience);

  const interview = await createInterview({
    candidateId,
    questions,
  });

  // REAL-TIME NOTIFICATION
  sendNotification(
    candidateId.toString(),

    "interview-created",

    {
      message: "Interview created successfully",
    },
  );

  return interview;
};

export const submitAnswerService = async (interviewId, question, answer) => {
  const interview = await findInterviewById(interviewId);

  if (!interview) {
    throw new Error("Interview not found");
  }

  const evaluation = await evaluateAnswer(question, answer);

  interview.answers.push({
    question,
    answer,
    evaluation,
  });

  const totalScore = interview.answers.reduce((acc, item) => {
    return acc + item.evaluation.technicalScore;
  }, 0);

  interview.finalScore = Math.round(totalScore / interview.answers.length);

  await interview.save();

  // REAL-TIME SCORE UPDATE
  sendNotification(
    interview.candidateId.toString(),

    "answer-evaluated",

    {
      finalScore: interview.finalScore,
    },
  );

  return interview;
};
