import resumeQueue from "../../queues/resume.queue.js";

export const uploadResumeService = async (file, userId) => {
  await resumeQueue.add("resume-job", {
    filePath: file.path,
    userId,
  });

  return {
    success: true,

    message: "Resume added to processing queue",
  };
};
