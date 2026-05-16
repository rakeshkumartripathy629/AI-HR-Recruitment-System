import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import upload from "../../middleware/upload.middleware.js";

import { uploadResumeController } from "./resume.controller.js";

const router = express.Router();

router.post(
  "/upload",

  authMiddleware,

  upload.single("resume"),

  uploadResumeController,
);

export default router;
