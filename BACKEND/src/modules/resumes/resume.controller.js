import asyncHandler from "../../utils/asyncHandler.js";

import Resume from "./resume.model.js";

import { uploadResumeService } from "./resume.service.js";

// ======================================================
// UPLOAD RESUME
// ======================================================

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

// ======================================================
// GET ALL RESUMES
// ======================================================

export const getAllResumesController = asyncHandler(async (req, res) => {
  const resumes = await Resume.find().sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,

    count: resumes.length,

    data: resumes,
  });
});

// ======================================================
// GET RESUME BY ID
// ======================================================

export const getResumeByIdController = asyncHandler(async (req, res) => {
  const resume = await Resume.findById(req.params.id);

  if (!resume) {
    return res.status(404).json({
      success: false,

      message: "Resume not found",
    });
  }

  res.status(200).json({
    success: true,

    data: resume,
  });
});

// ======================================================
// DELETE RESUME
// ======================================================

export const deleteResumeController = asyncHandler(async (req, res) => {
  const resume = await Resume.findByIdAndDelete(req.params.id);

  if (!resume) {
    return res.status(404).json({
      success: false,

      message: "Resume not found",
    });
  }

  res.status(200).json({
    success: true,

    message: "Resume deleted successfully",
  });
});
