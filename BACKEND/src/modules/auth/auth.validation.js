import { z } from "zod";

export const registerValidation = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters"),

  email: z
    .string()
    .email("Invalid email address"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),

  role: z
    .enum([
      "ADMIN",
      "RECRUITER",
      "CANDIDATE",
    ])
    .optional(),
});

export const loginValidation = z.object({
  email: z
    .string()
    .email("Invalid email"),

  password: z
    .string()
    .min(6, "Password required"),
});