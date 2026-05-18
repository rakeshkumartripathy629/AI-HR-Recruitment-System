// ===================================================
// src/modules/recruiter/recruiter.controller.js
// ===================================================

import asyncHandler from "../../utils/asyncHandler.js";

import Resume from "../resumes/resume.model.js";

import { createOrganizationService } from "./recruiter.service.js";

// ===================================================
// CREATE ORGANIZATION
// ===================================================

export const createOrganizationController = asyncHandler(async (req, res) => {
  const result = await createOrganizationService(req.body);

  res.status(201).json({
    success: true,

    data: result,
  });
});

// ===================================================
// GET PIPELINE
// ===================================================

export const pipelineController = asyncHandler(async (req, res) => {
  const resumes = await Resume.find();

  const pipeline = {
    applied: [],

    shortlisted: [],

    interviewed: [],

    hired: [],

    rejected: [],
  };

  resumes.forEach((resume) => {
    const candidate = {
      _id: resume._id,

      name: resume?.parsedData?.name || "Unknown",

      role: resume?.parsedData?.role || "Candidate",

      skills: resume?.parsedData?.skills || [],

      score: Math.floor(Math.random() * 30) + 70,

      status: resume?.status,
    };

    pipeline[resume.status].push(candidate);
  });

  res.status(200).json({
    success: true,

    data: pipeline,
  });
});

// ===================================================
// SHORTLIST
// ===================================================

export const shortlistController = asyncHandler(async (req, res) => {
  const { candidateId } = req.body;

  await Resume.findByIdAndUpdate(
    candidateId,

    {
      status: "shortlisted",
    },
  );

  res.status(200).json({
    success: true,

    message: "Candidate shortlisted",
  });
});

// ===================================================
// MOVE TO INTERVIEW
// ===================================================

export const moveToInterviewController = asyncHandler(async (req, res) => {
  const { candidateId } = req.body;

  await Resume.findByIdAndUpdate(
    candidateId,

    {
      status: "interviewed",
    },
  );

  res.status(200).json({
    success: true,

    message: "Moved to interview",
  });
});

// ===================================================
// HIRING DECISION
// ===================================================

export const hiringDecisionController = asyncHandler(async (req, res) => {
  const { candidateId, decision } = req.body;

  await Resume.findByIdAndUpdate(
    candidateId,

    {
      status: decision,
    },
  );

  res.status(200).json({
    success: true,

    message: `Candidate ${decision}`,
  });
});
