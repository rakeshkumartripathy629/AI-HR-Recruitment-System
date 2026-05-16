import mongoose from "mongoose";

import env from "./env.js";

const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000,
    });

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.log(error);

    process.exit(1);
  }
};

export default connectDB;
