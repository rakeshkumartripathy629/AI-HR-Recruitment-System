import { askAI } from "../../services/openai.service.js";

import { RESUME_PROMPT } from "./resume.prompt.js";

import extractJSON from "../../utils/extractJSON.js";

export const extractResumeData = async (resumeText) => {
  try {
    const prompt = RESUME_PROMPT(resumeText);

    const response = await askAI(prompt);

    return extractJSON(response);
  } catch (error) {
    console.log(error);

    throw new Error("Resume extraction failed");
  }
};
