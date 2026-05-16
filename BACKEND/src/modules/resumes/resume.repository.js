import Resume from "./resume.model.js";

export const createResume = async (payload) => {
  return await Resume.create(payload);
};
