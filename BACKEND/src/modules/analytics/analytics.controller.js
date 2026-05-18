import asyncHandler from "../../utils/asyncHandler.js";

import Resume from "../resumes/resume.model.js";

import Interview from "../interviews/interview.model.js";

// ===================================================
// DASHBOARD
// ===================================================

export const dashboardController =
  asyncHandler(async (req, res) => {

    const resumes =
      await Resume.find();

    const interviews =
      await Interview.find();

    const hired =
      resumes.filter(

        (r) =>
          r.status === "hired"
      );

    const monthly = [

      {
        month: "Jan",
        resumes: 12,
        interviews: 5,
        hired: 1,
      },

      {
        month: "Feb",
        resumes: 18,
        interviews: 8,
        hired: 2,
      },

      {
        month: "Mar",
        resumes: 25,
        interviews: 12,
        hired: 4,
      },

      {
        month: "Apr",
        resumes: resumes.length,
        interviews:
          interviews.length,
        hired: hired.length,
      },
    ];

    res.status(200).json({

      success: true,

      data: {

        stats: {

          avgTimeToHire: "12d",

          costPerHire: "₹8k",

          conversionRate:

            `${Math.round(
              (hired.length /
                (resumes.length || 1)
              ) * 100
            )}%`,

          candidateSatisfaction:
            "4.2",
        },

        monthly,
      },
    });
  });

// ===================================================
// FUNNEL
// ===================================================

export const funnelController =
  asyncHandler(async (req, res) => {

    const resumes =
      await Resume.find();

    const data = [

      {
        name: "Applied",

        value:
          resumes.filter(
            (r) =>
              r.status ===
              "applied"
          ).length,

        fill: "#00d4ff",
      },

      {
        name: "Shortlisted",

        value:
          resumes.filter(
            (r) =>
              r.status ===
              "shortlisted"
          ).length,

        fill: "#7c3aed",
      },

      {
        name: "Interviewed",

        value:
          resumes.filter(
            (r) =>
              r.status ===
              "interviewed"
          ).length,

        fill: "#f59e0b",
      },

      {
        name: "Hired",

        value:
          resumes.filter(
            (r) =>
              r.status ===
              "hired"
          ).length,

        fill: "#10b981",
      },

      {
        name: "Rejected",

        value:
          resumes.filter(
            (r) =>
              r.status ===
              "rejected"
          ).length,

        fill: "#f43f5e",
      },
    ];

    res.status(200).json({

      success: true,

      data,
    });
  });

// ===================================================
// REPORTS
// ===================================================

export const reportsController =
  asyncHandler(async (req, res) => {

    const resumes =
      await Resume.find();

    const skillMap = {};

    resumes.forEach((resume) => {

      const skills =

        resume?.parsedData
          ?.skills || [];

      skills.forEach((skill) => {

        skillMap[skill] =

          (skillMap[skill] || 0) + 1;
      });
    });

    const skills =
      Object.entries(skillMap)
        .map(([skill, count]) => ({

          skill,

          count,
        }))
        .sort(
          (a, b) =>
            b.count - a.count
        )
        .slice(0, 10);

    const atsBreakdown = [

      {
        name: "Excellent",

        value: 8,

        fill: "#10b981",
      },

      {
        name: "Good",

        value: 15,

        fill: "#00d4ff",
      },

      {
        name: "Average",

        value: 20,

        fill: "#f59e0b",
      },

      {
        name: "Weak",

        value: 5,

        fill: "#f43f5e",
      },
    ];

    res.status(200).json({

      success: true,

      data: {

        skills,

        atsBreakdown,
      },
    });
  });