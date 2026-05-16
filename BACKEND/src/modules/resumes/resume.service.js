import resumeQueue from "../../queues/resume.queue.js";

export const uploadResumeService = async (file, userId) => {
  await resumeQueue.add("resume-job", {
    filePath: file.path,

    userId,
  });

  return {
    message: "Resume added to processing queue",
  };
};
