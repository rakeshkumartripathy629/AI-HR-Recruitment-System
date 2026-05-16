import asyncHandler from "../../utils/asyncHandler.js";

import ApiResponse from "../../utils/apiResponse.js";

import { registerService, loginService } from "./auth.service.js";

import { registerValidation, loginValidation } from "./auth.validation.js";

export const registerController = asyncHandler(async (req, res) => {
  const validatedData = registerValidation.parse(req.body);

  const result = await registerService(validatedData);

  res
    .status(201)
    .json(new ApiResponse(201, "User registered successfully", result));
});

export const loginController = asyncHandler(async (req, res) => {
  const validatedData = loginValidation.parse(req.body);

  const result = await loginService(validatedData);

  res.status(200).json(new ApiResponse(200, "Login successful", result));
});
