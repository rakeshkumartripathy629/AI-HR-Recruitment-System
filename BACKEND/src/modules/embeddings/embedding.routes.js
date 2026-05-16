import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import roleMiddleware from "../../middleware/role.middleware.js";

import { searchCandidatesController } from "./embedding.controller.js";

const router = express.Router();

router.post(
  "/search",

  authMiddleware,

  roleMiddleware("ADMIN", "RECRUITER"),

  searchCandidatesController,
);

export default router;
