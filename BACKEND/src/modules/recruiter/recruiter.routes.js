import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import roleMiddleware from "../../middleware/role.middleware.js";

import { createOrganizationController } from "./recruiter.controller.js";

const router = express.Router();

router.post(
  "/organization/create",

  authMiddleware,

  roleMiddleware("ADMIN"),

  createOrganizationController,
);

export default router;
