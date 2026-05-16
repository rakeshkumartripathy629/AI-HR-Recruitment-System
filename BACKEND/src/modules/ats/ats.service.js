import Resume from "../resumes/resume.model.js";

import { generateATSAnalysis } from "./ats.engine.js";

export const atsEvaluationService = async (resumeId, jobDescription) => {
  const resume = await Resume.findById(resumeId);

  if (!resume) {
    throw new Error("Resume not found");
  }

  const result = await generateATSAnalysis(resume.parsedData, jobDescription);

  return result;
};
