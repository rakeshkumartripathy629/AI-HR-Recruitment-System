import bcrypt from "bcryptjs";

import { findUserByEmail, createUser } from "./auth.repository.js";

import generateToken from "../../utils/generateTokens.js";

export const registerService = async (body) => {
  const existingUser = await findUserByEmail(body.email);

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(body.password, 10);

  const user = await createUser({
    ...body,
    password: hashedPassword,
  });

  const token = generateToken({
    id: user._id,
    role: user.role,
  });

  return {
    user,
    token,
  };
};

export const loginService = async (body) => {
  const user = await findUserByEmail(body.email);

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isPasswordMatched = await bcrypt.compare(body.password, user.password);

  if (!isPasswordMatched) {
    throw new Error("Invalid credentials");
  }

  const token = generateToken({
    id: user._id,
    role: user.role,
  });

  return {
    user,
    token,
  };
};
