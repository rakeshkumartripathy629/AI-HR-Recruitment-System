import asyncHandler from "../../utils/asyncHandler.js";

import { atsEvaluationService } from "./ats.service.js";

export const atsEvaluationController = asyncHandler(async (req, res) => {
  const { resumeId, jobDescription } = req.body;

  const result = await atsEvaluationService(resumeId, jobDescription);

  res.status(200).json({
    success: true,
    result,
  });
});
