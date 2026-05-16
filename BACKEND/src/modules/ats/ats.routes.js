import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import roleMiddleware from "../../middleware/role.middleware.js";

import { atsEvaluationController } from "./ats.controller.js";

const router = express.Router();

router.post(
  "/evaluate",

  authMiddleware,

  roleMiddleware("ADMIN", "RECRUITER"),

  atsEvaluationController,
);

export default router;
