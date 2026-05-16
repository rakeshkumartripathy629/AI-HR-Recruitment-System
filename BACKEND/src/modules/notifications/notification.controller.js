import asyncHandler from "../../utils/asyncHandler.js";

import emailQueue from "../../queues/email.queue.js";

export const sendTestEmailController =
  asyncHandler(async (
    req,
    res
  ) => {
    const { to } = req.body;

    await emailQueue.add(
      "email-job",
      {
        to,

        subject:
          "AI HR System Test Email",

        html: `
          <h1>Email Working ✅</h1>
          <p>Your queue system is working.</p>
        `,
      }
    );

    res.status(200).json({
      success: true,

      message:
        "Email added to queue",
    });
  });