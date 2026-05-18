// ===================================================
// src/pages/Notifications.jsx
// ===================================================

import {
  useState
} from "react";

import axios from "axios";

import {
  Mail,
  Send,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export default function Notifications() {

  // ===================================================
  // STATES
  // ===================================================

  const [loading, setLoading] =
    useState(false);

  const [response, setResponse] =
    useState(null);

  // ===================================================
  // SEND TEST EMAIL
  // ===================================================

  const sendTestEmail = async () => {

    try {

      setLoading(true);

      setResponse(null);

      // ===============================================
      // POST API CALL
      // ===============================================

      const res =
        await axios.post(

          "http://localhost:4000/api/v1/notifications/test-email"
        );

      setResponse({

        success: true,

        message:

          res?.data?.message ||

          "Email Sent Successfully",
      });

    } catch (error) {

      console.error(error);

      setResponse({

        success: false,

        message:

          error?.response?.data
            ?.message ||

          error?.message ||

          "Email Sending Failed",
      });

    } finally {

      setLoading(false);
    }
  };

  // ===================================================
  // UI
  // ===================================================

  return (

    <div className="
      p-8
      min-h-screen
      bg-bg
      text-white
    ">

      {/* ===================================================
          CARD
      =================================================== */}

      <div className="
        max-w-xl
        mx-auto
        bg-surface
        border
        border-border
        rounded-2xl
        p-8
        shadow-2xl
      ">

        {/* ICON */}

        <div className="
          w-16
          h-16
          rounded-2xl
          bg-accent/10
          flex
          items-center
          justify-center
          mb-6
        ">

          <Mail
            size={32}
            className="
              text-accent
            "
          />

        </div>

        {/* TITLE */}

        <h1 className="
          text-3xl
          font-bold
          mb-2
        ">

          Notification System

        </h1>

        <p className="
          text-muted
          mb-8
        ">

          Send real email notifications using backend API.

        </p>

        {/* BUTTON */}

        <button
          onClick={sendTestEmail}
          disabled={loading}
          className="
            w-full
            flex
            items-center
            justify-center
            gap-2
            bg-accent
            hover:bg-accent/80
            transition-all
            py-4
            rounded-xl
            font-semibold
          "
        >

          {loading ? (

            <>
              <div className="
                w-5
                h-5
                border-2
                border-white
                border-t-transparent
                rounded-full
                animate-spin
              " />

              Sending Email...

            </>

          ) : (

            <>
              <Send size={18} />

              Send Test Email

            </>

          )}

        </button>

        {/* RESPONSE */}

        {response && (

          <div className={`
            mt-6
            p-4
            rounded-xl
            border
            flex
            items-start
            gap-3

            ${
              response.success

                ? `
                  bg-green-500/10
                  border-green-500/20
                  text-green-400
                `

                : `
                  bg-red-500/10
                  border-red-500/20
                  text-red-400
                `
            }
          `}>

            {response.success ? (

              <CheckCircle size={20} />

            ) : (

              <AlertCircle size={20} />

            )}

            <div>

              <div className="
                font-semibold
                mb-1
              ">

                {response.success

                  ? "Success"

                  : "Error"}

              </div>

              <div className="
                text-sm
              ">

                {response.message}

              </div>

            </div>

          </div>

        )}

        {/* API INFO */}

        <div className="
          mt-8
          border-t
          border-border
          pt-6
        ">

          <div className="
            text-xs
            uppercase
            tracking-wider
            text-muted
            mb-2
          ">

            Connected API

          </div>

          <div className="
            bg-black/30
            rounded-lg
            px-4
            py-3
            text-sm
            font-mono
            text-accent
            break-all
          ">

            POST http://localhost:4000/api/v1/notifications/test-email

          </div>

        </div>

      </div>

    </div>
  );
}