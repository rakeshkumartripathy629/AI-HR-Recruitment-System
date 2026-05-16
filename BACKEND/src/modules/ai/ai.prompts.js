export const RECRUITER_RAG_PROMPT = (
  recruiterQuery,
  candidates
) => `
You are an AI recruiter.

Recruiter Query:
${recruiterQuery}

Candidates:
${JSON.stringify(candidates).slice(0, 3000)}

Analyze candidates and return ONLY valid JSON.

Format:
{
  "summary": "",
  "topCandidates": [
    {
      "name": "",
      "score": 0,
      "strengths": [],
      "weaknesses": [],
      "recommendation": ""
    }
  ]
}
`;