import { askAI } from "../../services/openai.service.js";

import { searchCandidates } from "../embeddings/embedding.search.js";

import { RECRUITER_RAG_PROMPT } from "./ai.prompts.js";

import extractJSON from "../../utils/extractJSON.js";

export const recruiterRAGService =
  async (query) => {
    try {
      const candidates =
        await searchCandidates(
          query
        );

      const optimizedCandidates =
        candidates.map(
          (candidate) => ({
            name:
              candidate.parsedData
                ?.name || "",

            skills:
              candidate.parsedData
                ?.skills || [],

            experience:
              candidate.parsedData
                ?.experience ||
              "",

            score:
              candidate.score,
          })
        );

      const prompt =
        RECRUITER_RAG_PROMPT(
          query,
          optimizedCandidates
        );

      const response =
        await askAI(prompt);

      console.log(
        "AI RESPONSE:",
        response
      );

      return extractJSON(
        response
      );
    } catch (error) {
      console.log(
        "RAG ERROR:",
        error.message
      );

      throw new Error(
        "RAG analysis failed"
      );
    }
  };