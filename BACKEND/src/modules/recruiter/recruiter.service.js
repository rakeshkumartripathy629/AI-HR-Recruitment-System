import {
  createOrganization,
  findOrganizationByEmail,
} from "./recruiter.repository.js";

export const createOrganizationService = async (body) => {
  const existingOrg = await findOrganizationByEmail(body.companyEmail);

  if (existingOrg) {
    throw new Error("Organization already exists");
  }

  const organization = await createOrganization(body);

  return organization;
};
