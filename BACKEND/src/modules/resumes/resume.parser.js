import fs from "fs";

import pdf from "pdf-parse";

export const parseResume = async (filePath) => {
  try {
    console.log("FILE PATH:", filePath);

    // =========================
    // READ PDF
    // =========================

    const dataBuffer = fs.readFileSync(filePath);

    const pdfData = await pdf(dataBuffer);

    const text = pdfData.text;

    console.log("========= RAW PDF TEXT =========");

    console.log(text);

    // =========================
    // SPLIT LINES
    // =========================

    const lines = text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    console.log("========= LINES =========");

    console.log(lines);

    // =========================
    // NAME
    // =========================

    let name = "Unknown";

    for (const line of lines.slice(0, 20)) {
      if (
        line.length > 3 &&
        line.length < 40 &&
        /^[A-Za-z\s]+$/.test(line) &&
        !line.includes("@")
      ) {
        name = line;

        break;
      }
    }

    // =========================
    // EMAIL
    // =========================

    const emailRegex = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

    const emailMatch = text.match(emailRegex);

    // =========================
    // PHONE
    // =========================

    const phoneRegex = /(\+91[-\s]?)?[6-9]\d{9}/g;

    const phoneMatch = text.match(phoneRegex);

    // =========================
    // SKILLS
    // =========================

    const skillsKeywords = [
      "JavaScript",
      "Node.js",
      "React",
      "MongoDB",
      "Express",
      "Redis",
      "Docker",
      "AWS",
      "Kubernetes",
      "ELK",
      "Kafka",
      "RabbitMQ",
      "TypeScript",
      "Next.js",
      "SQL",
      "Python",
      "Java",
      "Git",
    ];

    const skills = skillsKeywords.filter((skill) =>
      text.toLowerCase().includes(skill.toLowerCase()),
    );

    // =========================
    // EDUCATION
    // =========================

    const educationRegex = /(B\.Tech|Bachelor|Master|MCA|MBA|BCA)/i;

    const educationMatch = text.match(educationRegex);

    // =========================
    // EXPERIENCE
    // =========================

    const experience = text.substring(0, 3000);

    // =========================
    // FINAL DATA
    // =========================

    const parsedData = {
      name,

      email: emailMatch ? emailMatch[0] : "",

      phone: phoneMatch ? phoneMatch[0] : "",

      skills,

      experience,

      education: educationMatch ? educationMatch[0] : "",
    };

    console.log("========= FINAL PARSED DATA =========");

    console.log(parsedData);

    return parsedData;
  } catch (error) {
    console.log("PARSER ERROR:");

    console.log(error);

    return {
      name: "Unknown",

      email: "",

      phone: "",

      skills: [],

      experience: "",

      education: "",
    };
  }
};
