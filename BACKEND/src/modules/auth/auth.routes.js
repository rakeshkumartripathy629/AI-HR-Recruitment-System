import express from "express";

import {
  registerController,
  loginController,
} from "./auth.controller.js";

const router =
  express.Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register User
 *     tags:
 *       - Auth
 *     responses:
 *       201:
 *         description: User registered
 */
router.post(
  "/register",
  registerController
);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login User
 *     tags:
 *       - Auth
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post(
  "/login",
  loginController
);

export default router;