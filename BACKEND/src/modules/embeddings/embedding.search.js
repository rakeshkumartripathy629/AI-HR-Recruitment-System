// import Resume from "../resumes/resume.model.js";

// import { createEmbedding } from "../../services/vector.service.js";

// export const searchCandidates = async (query) => {
//   try {
//     const queryEmbedding = await createEmbedding(query);

//     const candidates = await Resume.aggregate([
//       {
//         $vectorSearch: {
//           index: "resume_vector_index",

//           path: "embedding",

//           queryVector: queryEmbedding,

//           numCandidates: 100,

//           limit: 10,
//         },
//       },

//       {
//         $project: {
//           parsedData: 1,
//           score: {
//             $meta: "vectorSearchScore",
//           },
//         },
//       },
//     ]);

//     return candidates;
//   } catch (error) {
//     console.log(error);

//     throw new Error("Candidate search failed");
//   }
// };

import Resume from "../resumes/resume.model.js";

import { createEmbedding } from "../../services/vector.service.js";

const cosineSimilarity = (vecA, vecB) => {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];

    normA += vecA[i] ** 2;

    normB += vecB[i] ** 2;
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

export const searchCandidates = async (query) => {
  const queryEmbedding = await createEmbedding(query);

  const resumes = await Resume.find();

  const scored = resumes.map((resume) => {
    const score = cosineSimilarity(queryEmbedding, resume.embedding);

    return {
      ...resume.toObject(),

      score,
    };
  });

  scored.sort((a, b) => b.score - a.score);

  // IMPORTANT
  // Only top 3 candidates

  return scored.slice(0, 3);
};
