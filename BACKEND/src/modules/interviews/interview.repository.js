import Interview from "./interview.model.js";

export const createInterview = async (payload) => {
  return await Interview.create(payload);
};

export const findInterviewById = async (id) => {
  return await Interview.findById(id);
};

export const updateInterview = async (id, payload) => {
  return await Interview.findByIdAndUpdate(id, payload, {
    new: true,
  });
};
