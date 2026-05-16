import { ATS_WEIGHTS } from "./ats.weights.js";

export const calculateATSScore =
  (
    resumeSkills,
    jdSkills
  ) => {
    let score = 0;

    const matchedSkills =
      resumeSkills.filter(
        (skill) =>
          jdSkills.includes(
            skill
          )
      );

    const missingSkills =
      jdSkills.filter(
        (skill) =>
          !resumeSkills.includes(
            skill
          )
      );

    const skillScore =
      (
        matchedSkills.length /
        jdSkills.length
      ) *
      ATS_WEIGHTS.SKILLS;

    score += skillScore;

    return {
      score:
        Math.round(score),

      matchedSkills,

      missingSkills,
    };
  };