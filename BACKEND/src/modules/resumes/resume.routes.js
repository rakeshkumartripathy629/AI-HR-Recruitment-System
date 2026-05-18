import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import upload from "../../middleware/upload.middleware.js";

import {
  uploadResumeController,
  getAllResumesController,
  getResumeByIdController,
  deleteResumeController,
} from "./resume.controller.js";

const router = express.Router();

// ===================================================
// UPLOAD RESUME
// ===================================================

router.post(
  "/upload",

  authMiddleware,

  upload.single("resume"),

  uploadResumeController,
);

// ===================================================
// GET ALL RESUMES
// ===================================================

router.get(
  "/get-all",

  authMiddleware,

  getAllResumesController,
);

// ===================================================
// GET RESUME BY ID
// ===================================================

router.get(
  "/:id",

  authMiddleware,

  getResumeByIdController,
);

// ===================================================
// DELETE RESUME
// ===================================================

router.delete(
  "/:id",

  authMiddleware,

  deleteResumeController,
);

export default router;
