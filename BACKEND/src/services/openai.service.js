import client from "../config/openai.js";

export const askAI = async (prompt) => {
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.3,

      max_tokens: 800,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.log("AI ERROR:", error.response?.data || error.message);

    throw new Error("AI request failed");
  }
};
