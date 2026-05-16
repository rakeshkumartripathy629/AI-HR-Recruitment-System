import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import { sendTestEmailController } from "./notification.controller.js";

const router = express.Router();

router.post(
  "/test-email",

  authMiddleware,

  sendTestEmailController
);

export default router;