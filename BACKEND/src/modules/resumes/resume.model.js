import mongoose from "mongoose";

// ===================================================
// RESUME SCHEMA
// ===================================================

const resumeSchema =
  new mongoose.Schema(

    {
      // =================================================
      // CANDIDATE
      // =================================================

      candidateId: {

        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",

        required: true,
      },

      // =================================================
      // RESUME FILE
      // =================================================

      resumeUrl: {

        type: String,

        required: true,
      },

      // =================================================
      // PARSED AI DATA
      // =================================================

      parsedData: {

        type: Object,

        default: {},
      },

      // =================================================
      // VECTOR EMBEDDING
      // =================================================

      embedding: {

        type: [Number],

        default: [],
      },

      // =================================================
      // PIPELINE STATUS
      // =================================================

      status: {

        type: String,

        enum: [

          "applied",

          "shortlisted",

          "interviewed",

          "hired",

          "rejected",
        ],

        default: "applied",
      },

      // =================================================
      // ORGANIZATION
      // =================================================

      organizationId: {

        type:
          mongoose.Schema.Types.ObjectId,

        ref: "Organization",
      },
    },

    {
      timestamps: true,
    },
  );

// ===================================================
// INDEXES
// ===================================================

resumeSchema.index({
  candidateId: 1,
});

resumeSchema.index({
  status: 1,
});

// ===================================================
// MODEL
// ===================================================

const Resume =

  mongoose.models.Resume ||

  mongoose.model(
    "Resume",
    resumeSchema,
  );

// ===================================================
// EXPORT
// ===================================================

export default Resume;