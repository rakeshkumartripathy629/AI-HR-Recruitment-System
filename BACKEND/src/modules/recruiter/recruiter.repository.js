import Organization from "./recruiter.model.js";

export const createOrganization = async (payload) => {
  return await Organization.create(payload);
};

export const findOrganizationByEmail = async (email) => {
  return await Organization.findOne({
    companyEmail: email,
  });
};
