import mongoose from "mongoose";

const organizationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
    },

    companyEmail: {
      type: String,
      required: true,
      unique: true,
    },

    companySize: String,

    industry: String,

    website: String,

    logo: String,

    subscriptionPlan: {
      type: String,

      enum: ["FREE", "PRO", "ENTERPRISE"],

      default: "FREE",
    },
  },

  {
    timestamps: true,
  },
);

const Organization =
  mongoose.models.Organization ||
  mongoose.model("Organization", organizationSchema);

export default Organization;
