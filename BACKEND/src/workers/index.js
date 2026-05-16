import dotenv from "dotenv";

dotenv.config();

import mongoose from "mongoose";

const startWorkers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000,
    });

    console.log("✅ Worker Mongo Connected");

    await Promise.all([
      import("./resume.worker.js"),

      import("./embedding.worker.js"),

      import("./ats.worker.js"),

      import("./interview.worker.js"),

      import("./email.worker.js"),
    ]);

    console.log("✅ All Workers Started");
  } catch (error) {
    console.log("❌ Worker Startup Error");

    console.log(error);

    process.exit(1);
  }
};

startWorkers();
