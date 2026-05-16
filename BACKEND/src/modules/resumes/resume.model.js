import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "User",
    },

    resumeUrl: String,

    parsedData: {
      type: Object,
    },

    embedding: {
      type: [Number],
    },

    organizationId: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "Organization",
    },
  },

  {
    timestamps: true,
  },
);

resumeSchema.index({
  embedding: "cosmosSearch",
});

const Resume = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

export default Resume;
