import asyncHandler from "../../utils/asyncHandler.js";

import { searchCandidates } from "./embedding.search.js";

export const searchCandidatesController = asyncHandler(async (req, res) => {
  const { query } = req.body;

  const candidates = await searchCandidates(query);

  res.status(200).json({
    success: true,
    results: candidates,
  });
});
