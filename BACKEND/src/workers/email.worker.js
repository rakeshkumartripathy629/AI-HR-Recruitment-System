import { Worker } from "bullmq";

import nodemailer from "nodemailer";

import redisConnection from "../config/redis.js";

const worker = new Worker(
  "email-processing",

  async (job) => {
    try {
      const testAccount =
        await nodemailer.createTestAccount();

      console.log(
        "Test Account Created"
      );

      const transporter =
        nodemailer.createTransport({
          host:
            "smtp.ethereal.email",

          port: 587,

          secure: false,

          auth: {
            user:
              testAccount.user,

            pass:
              testAccount.pass,
          },
        });

      const info =
        await transporter.sendMail({
          from:
            '"AI HR" <aihr@test.com>',

          to: job.data.to,

          subject:
            job.data.subject,

          html:
            job.data.html,
        });

      console.log(
        "✅ Email Sent"
      );

      console.log(
        "Preview URL:"
      );

      console.log(
        nodemailer.getTestMessageUrl(
          info
        )
      );
    } catch (error) {
      console.log(error);
    }
  },

  {
    connection:
      redisConnection,
  }
);

export default worker;