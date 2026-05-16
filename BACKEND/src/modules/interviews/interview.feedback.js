export const INTERVIEW_FEEDBACK_PROMPT = (question, answer) => `
You are an expert AI interviewer.

Evaluate the answer.

Question:
${question}

Answer:
${answer}

Return ONLY valid JSON.

Format:
{
  "technicalScore": number,
  "communicationScore": number,
  "confidenceScore": number,
  "strengths": [],
  "weaknesses": [],
  "feedback": ""
}
`;
