// ===================================================
// src/modules/recruiter/recruiter.routes.js
// ===================================================

import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import roleMiddleware from "../../middleware/role.middleware.js";

import {

  createOrganizationController,

  pipelineController,

  shortlistController,

  moveToInterviewController,

  hiringDecisionController,

} from "./recruiter.controller.js";

const router =
  express.Router();

// ===================================================
// ORGANIZATION
// ===================================================

router.post(

  "/organization/create",

  authMiddleware,

  roleMiddleware("ADMIN"),

  createOrganizationController
);

// ===================================================
// PIPELINE
// ===================================================

router.get(

  "/pipeline",

  authMiddleware,

  pipelineController
);

// ===================================================
// SHORTLIST
// ===================================================

router.post(

  "/shortlist",

  authMiddleware,

  shortlistController
);

// ===================================================
// MOVE TO INTERVIEW
// ===================================================

router.post(

  "/move-to-interview",

  authMiddleware,

  moveToInterviewController
);

// ===================================================
// HIRING DECISION
// ===================================================

router.post(

  "/hiring-decision",

  authMiddleware,

  hiringDecisionController
);

export default router;