export const ATS_PROMPT = (resumeData, jobDescription) => `
You are an AI ATS Evaluator.

IMPORTANT:
Return ONLY pure JSON.
Do NOT use markdown.
Do NOT use \`\`\`json.
Do NOT explain anything.

Required JSON format:

{
  "atsScore": number,
  "matchedSkills": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "recommendation": ""
}

Resume:
${JSON.stringify(resumeData)}

Job Description:
${jobDescription}
`;
