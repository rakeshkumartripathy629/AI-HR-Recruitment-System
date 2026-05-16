export const RESUME_PROMPT = (resumeText) => `
You are an AI Resume Parser.

Extract:

- fullName
- email
- phone
- skills
- experience
- education
- projects
- certifications

IMPORTANT:
Return ONLY valid JSON.
Do NOT use markdown.
Do NOT use \`\`\`json.

Example format:

{
  "fullName": "",
  "email": "",
  "phone": "",
  "skills": [],
  "experience": [],
  "education": [],
  "projects": [],
  "certifications": []
}

Resume:
${resumeText}
`;
