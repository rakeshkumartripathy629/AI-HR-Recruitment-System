import asyncHandler from "../../utils/asyncHandler.js";

import { uploadResumeService } from "./resume.service.js";

export const uploadResumeController = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Resume file required",
    });
  }

  const result = await uploadResumeService(req.file, req.user.id);

  res.status(201).json({
    success: true,
    message: "Resume uploaded successfully",
    data: result,
  });
});
