import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import {

  dashboardController,

  funnelController,

  reportsController,

} from "./analytics.controller.js";

const router =
  express.Router();

// ===================================================
// DASHBOARD
// ===================================================

router.get(

  "/dashboard",

  authMiddleware,

  dashboardController
);

// ===================================================
// FUNNEL
// ===================================================

router.get(

  "/funnel",

  authMiddleware,

  funnelController
);

// ===================================================
// REPORTS
// ===================================================

router.get(

  "/reports",

  authMiddleware,

  reportsController
);

export default router;