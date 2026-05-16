import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import roleMiddleware from "../../middleware/role.middleware.js";

import {
  createInterviewController,
  submitAnswerController,
} from "./interview.controller.js";

const router = express.Router();

router.post(
  "/create",

  authMiddleware,

  roleMiddleware("ADMIN", "RECRUITER"),

  createInterviewController,
);

router.post(
  "/submit-answer",

  authMiddleware,

  submitAnswerController,
);

export default router;
