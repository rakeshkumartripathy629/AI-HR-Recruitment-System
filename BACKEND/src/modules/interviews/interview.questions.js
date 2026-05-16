import { askAI } from "../../services/openai.service.js";

import { INTERVIEW_QUESTION_PROMPT } from "./interview.prompt.js";

import extractJSON from "../../utils/extractJSON.js";

export const generateQuestions =
  async (
    skills,
    experience
  ) => {

    const prompt =
      INTERVIEW_QUESTION_PROMPT(
        skills,
        experience
      );

    const response =
      await askAI(prompt);

    console.log(
      "=========== AI RESPONSE ==========="
    );

    console.log(response);

    console.log(
      "==================================="
    );

    try {

      const parsed =
        extractJSON(
          response
        );

      return parsed;

    } catch (error) {

      console.log(
        "JSON ERROR:",
        error.message
      );

      // FALLBACK QUESTIONS

      return [
        {
          question:
            "Explain Node.js event loop",

          difficulty:
            "medium",
        },

        {
          question:
            "What is MongoDB indexing?",

          difficulty:
            "medium",
        },

        {
          question:
            "Explain Redis caching",

          difficulty:
            "hard",
        },
      ];
    }
  };