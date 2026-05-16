import { generateEmbedding } from "../modules/embeddings/embedding.generator.js";

export const createEmbedding =
  async (text) => {
    return await generateEmbedding(
      text
    );
  };

  