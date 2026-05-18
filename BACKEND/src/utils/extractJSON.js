const extractJSON = (text) => {
  try {
    // ===============================================
    // REMOVE MARKDOWN
    // ===============================================

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // ===============================================
    // FIND JSON OBJECT
    // ===============================================

    const start = cleaned.indexOf("{");

    const end = cleaned.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("No JSON found");
    }

    const jsonString = cleaned.slice(start, end + 1);

    // ===============================================
    // PARSE JSON
    // ===============================================

    return JSON.parse(jsonString);
  } catch (error) {
    console.log("JSON Extract Error:", error.message);

    console.log("RAW AI RESPONSE:", text);

    // ===============================================
    // SAFE FALLBACK
    // ===============================================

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

export default extractJSON;
