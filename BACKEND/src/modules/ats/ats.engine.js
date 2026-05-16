import { askAI } from "../../services/openai.service.js";

import { ATS_PROMPT } from "./ats.prompt.js";

import extractJSON from "../../utils/extractJSON.js";

export const generateATSAnalysis = async (resumeData, jobDescription) => {
  try {
    const prompt = ATS_PROMPT(resumeData, jobDescription);

    const response = await askAI(prompt);

    return extractJSON(response);
  } catch (error) {
    console.log(error);

    throw new Error("ATS analysis failed");
  }
};
