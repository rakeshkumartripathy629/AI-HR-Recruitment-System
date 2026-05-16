import asyncHandler from "../../utils/asyncHandler.js";

import { createOrganizationService } from "./recruiter.service.js";

export const createOrganizationController = asyncHandler(async (req, res) => {
  const result = await createOrganizationService(req.body);

  res.status(201).json({
    success: true,
    data: result,
  });
});
