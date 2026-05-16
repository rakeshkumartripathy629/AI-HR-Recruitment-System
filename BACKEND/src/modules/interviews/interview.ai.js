import { askAI } from "../../services/openai.service.js";

import { INTERVIEW_FEEDBACK_PROMPT } from "./interview.feedback.js";

import extractJSON from "../../utils/extractJSON.js";

export const evaluateAnswer = async (question, answer) => {
  try {
    const prompt = INTERVIEW_FEEDBACK_PROMPT(question, answer);

    const response = await askAI(prompt);

    return extractJSON(response);
  } catch (error) {
    console.log(error);

    throw new Error("Answer evaluation failed");
  }
};
