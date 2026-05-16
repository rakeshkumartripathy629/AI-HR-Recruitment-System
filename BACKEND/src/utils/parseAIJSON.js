const parseAIJSON = (response) => {
  try {
    const cleaned = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  } catch (error) {
    console.log("JSON Parse Error:", error);

    throw new Error("Invalid AI JSON response");
  }
};

export default parseAIJSON;
