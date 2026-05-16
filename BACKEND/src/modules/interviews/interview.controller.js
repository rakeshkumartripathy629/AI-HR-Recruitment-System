import asyncHandler from "../../utils/asyncHandler.js";

import {
  createInterviewService,
  submitAnswerService,
} from "./interview.service.js";

export const createInterviewController = asyncHandler(async (req, res) => {
  const { candidateId, resumeId } = req.body;

  const result = await createInterviewService(candidateId, resumeId);

  res.status(201).json({
    success: true,
    data: result,
  });
});

export const submitAnswerController = asyncHandler(async (req, res) => {
  const { interviewId, question, answer } = req.body;

  const result = await submitAnswerService(interviewId, question, answer);

  res.status(200).json({
    success: true,
    data: result,
  });
});
