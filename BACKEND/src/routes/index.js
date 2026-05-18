import express from "express";

import authRoutes from "../modules/auth/auth.routes.js";

import aiRoutes from "../modules/ai/ai.routes.js";

import resumeRoutes from "../modules/resumes/resume.routes.js";

import embeddingRoutes from "../modules/embeddings/embedding.routes.js";

import atsRoutes from "../modules/ats/ats.routes.js";

import interviewRoutes from "../modules/interviews/interview.routes.js";

import recruiterRoutes from "../modules/recruiter/recruiter.routes.js";
import notificationRoutes from "../modules/notifications/notification.routes.js";
import analyticsRoutes from "../modules/analytics/analytics.routes.js";

const router = express.Router();

router.use("/auth", authRoutes);

router.use("/ai", aiRoutes);

router.use("/resumes", resumeRoutes);

router.use("/embeddings", embeddingRoutes);

router.use("/ats", atsRoutes);

router.use("/interviews", interviewRoutes);

router.use("/recruiter", recruiterRoutes);
router.use("/notifications", notificationRoutes);
router.use("/analytics", analyticsRoutes);

export default router;
