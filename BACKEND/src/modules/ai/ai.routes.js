import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import roleMiddleware from "../../middleware/role.middleware.js";

import { recruiterRAGController } from "./ai.controller.js";

const router = express.Router();

router.post(
  "/recruiter-rag",

  authMiddleware,

  roleMiddleware("ADMIN", "RECRUITER"),

  recruiterRAGController,
);

export default router;
