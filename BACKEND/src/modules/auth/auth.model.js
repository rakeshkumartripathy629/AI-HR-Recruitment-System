import mongoose from "mongoose";

const authSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["ADMIN", "RECRUITER", "CANDIDATE"],
      default: "CANDIDATE",
    },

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

const User = mongoose.models.User || mongoose.model("User", authSchema);

export default User;
