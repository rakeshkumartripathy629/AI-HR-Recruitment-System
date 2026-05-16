import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "User",
    },

    questions: [
      {
        question: String,
        difficulty: String,
      },
    ],

    answers: [
      {
        question: String,

        answer: String,

        evaluation: {
          technicalScore: Number,

          communicationScore: Number,

          confidenceScore: Number,

          strengths: [String],

          weaknesses: [String],

          feedback: String,
        },
      },
    ],

    finalScore: Number,

    status: {
      type: String,

      default: "PENDING",
    },
  },

  {
    timestamps: true,
  },
);

const Interview =
  mongoose.models.Interview || mongoose.model("Interview", interviewSchema);

export default Interview;
