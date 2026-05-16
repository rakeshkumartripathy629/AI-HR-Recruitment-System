import asyncHandler from "../../utils/asyncHandler.js";

import { recruiterRAGService } from "./ai.rag.js";

export const recruiterRAGController = asyncHandler(async (req, res) => {
  const { query } = req.body;

  const result = await recruiterRAGService(query);

  res.status(200).json({
    success: true,
    result,
  });
});
