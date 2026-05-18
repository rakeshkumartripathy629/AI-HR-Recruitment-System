import { useState, useEffect } from "react";

import { Send } from "lucide-react";

import { interviewAPI, resumeAPI } from "../api";

import { useApp } from "../context/AppContext";

import { SectionHeader, Spinner } from "../components/UI";

export default function Interviews() {
  const { toast } = useApp();

  // ===================================================
  // STATES
  // ===================================================

  const [msgs, setMsgs] = useState(() => {
    const saved = localStorage.getItem("interview_msgs");

    return saved ? JSON.parse(saved) : [];
  });

  const [answer, setAnswer] = useState("");

  const [intId, setIntId] = useState(() => {
    return localStorage.getItem("interview_id") || "";
  });

  const [resumeId, setResumeId] = useState("");

  const [resumes, setResumes] = useState([]);

  const [creating, setCreating] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [finalScore, setFinalScore] = useState(() => {
    const saved = localStorage.getItem("interview_final_score");

    return saved ? JSON.parse(saved) : null;
  });

  // ===================================================
  // SAVE STORAGE
  // ===================================================

  useEffect(() => {
    localStorage.setItem("interview_msgs", JSON.stringify(msgs));
  }, [msgs]);

  useEffect(() => {
    localStorage.setItem("interview_id", intId);
  }, [intId]);

  useEffect(() => {
    localStorage.setItem(
      "interview_final_score",

      JSON.stringify(finalScore),
    );
  }, [finalScore]);

  // ===================================================
  // FETCH RESUMES
  // ===================================================

  const fetchResumes = async () => {
    try {
      const response = await resumeAPI.list();

      const data = response?.data?.data || [];

      setResumes(data);

      if (data.length > 0) {
        setResumeId(data[0]._id);
      }
    } catch (error) {
      console.error(error);

      toast("Failed to fetch resumes");
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  // ===================================================
  // CREATE INTERVIEW
  // ===================================================

  const createInterview = async () => {
    if (!resumeId) {
      toast("Please select resume");

      return;
    }

    try {
      setCreating(true);

      // IMPORTANT FIX

      const candidateId = localStorage.getItem("hireiq_user_id");

      if (!candidateId) {
        toast("Candidate ID missing. Please login again.");

        return;
      }

      const response = await interviewAPI.create(
        candidateId,

        resumeId,
      );

      const data = response?.data?.data;

      if (!data) {
        toast("Invalid interview response");

        return;
      }

      setIntId(data._id);

      // =================================================
      // FIRST QUESTION
      // =================================================

      const firstQuestion =
        data?.questions?.[0]?.question ||
        data?.firstQuestion ||
        "Introduce yourself";

      setMsgs([
        {
          from: "ai",

          text: firstQuestion,
        },
      ]);

      toast("🤖 AI Interview Created");
    } catch (error) {
      console.error(error);

      toast(
        error?.response?.data?.message ||
          error?.message ||
          "Interview creation failed",
      );
    } finally {
      setCreating(false);
    }
  };

  // ===================================================
  // SUBMIT ANSWER
  // ===================================================

  const submitAnswer = async () => {
    if (!answer.trim() || !intId) return;

    const userAnswer = answer;

    // USER MESSAGE

    setMsgs((prev) => [
      ...prev,

      {
        from: "user",

        text: userAnswer,
      },
    ]);

    setAnswer("");

    try {
      setSubmitting(true);

      const response = await interviewAPI.submitAnswer(
        intId,

        userAnswer,
      );

      const data = response?.data?.data;

      if (!data) {
        toast("Invalid evaluation response");

        return;
      }

      // =================================================
      // FINAL SCORE
      // =================================================

      if (data?.finalScore) {
        setFinalScore(data.finalScore);
      }

      // =================================================
      // EVALUATION
      // =================================================

      const evaluation = data?.evaluation || {};

      setMsgs((prev) => [
        ...prev,

        {
          from: "eval",

          scores: {
            tech: evaluation?.technicalScore || 0,

            comm: evaluation?.communicationScore || 0,

            conf: evaluation?.confidenceScore || 0,
          },

          feedback: evaluation?.feedback || "Answer evaluated",
        },
      ]);

      // =================================================
      // NEXT QUESTION
      // =================================================

      if (data?.nextQuestion) {
        setMsgs((prev) => [
          ...prev,

          {
            from: "ai",

            text: data.nextQuestion,
          },
        ]);
      }

      toast("✅ Answer Evaluated");
    } catch (error) {
      console.error(error);

      toast(
        error?.response?.data?.message ||
          error?.message ||
          "Answer evaluation failed",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ===================================================
  // CLEAR SESSION
  // ===================================================

  const clearSession = () => {
    localStorage.removeItem("interview_msgs");

    localStorage.removeItem("interview_id");

    localStorage.removeItem("interview_final_score");

    setMsgs([]);

    setIntId("");

    setFinalScore(null);

    toast("Interview cleared");
  };

  // ===================================================
  // UI
  // ===================================================

  return (
    <div
      className="
      p-8
      animate-fade-in
    "
    >
      {/* ===================================================
          CREATE INTERVIEW
      =================================================== */}

      <div
        className="
        card
        mb-5
      "
      >
        <SectionHeader title="🤖 AI Interview" sub="Real AI interview system" />

        {/* RESUME */}

        <div className="mb-5">
          <label
            className="
            block
            text-xs
            text-muted
            uppercase
            mb-2
          "
          >
            Resume
          </label>

          <select
            className="form-ctrl"
            value={resumeId}
            onChange={(e) => setResumeId(e.target.value)}
          >
            {resumes.map((resume) => (
              <option key={resume._id} value={resume._id}>
                {resume?.parsedData?.name || "Unknown"}
              </option>
            ))}
          </select>
        </div>

        {/* BUTTONS */}

        <div
          className="
          flex
          gap-3
          flex-wrap
        "
        >
          <button
            onClick={createInterview}
            disabled={creating}
            className="
              btn-primary
            "
          >
            {creating ? <Spinner size={14} /> : "Generate Questions →"}
          </button>

          <button
            onClick={clearSession}
            className="
              btn-danger-soft
            "
          >
            Clear Session
          </button>
        </div>

        {/* FINAL SCORE */}

        {finalScore && (
          <div
            className="
            mt-5
            p-4
            rounded-xl
            border
            border-accent3/25
            bg-accent3/5
          "
          >
            <div
              className="
              text-accent3
              font-bold
            "
            >
              🏆 Final Score: {finalScore}/100
            </div>
          </div>
        )}
      </div>

      {/* ===================================================
          CHAT
      =================================================== */}

      <div className="card">
        <SectionHeader title="💬 Interview Session" />

        {/* MESSAGES */}

        <div
          className="
          bg-surface2
          rounded-xl
          p-5
          max-h-[500px]
          overflow-y-auto
          mb-4
          space-y-4
        "
        >
          {msgs.length === 0 ? (
            <div
              className="
              text-center
              text-muted
              py-10
            "
            >
              Create interview to start
            </div>
          ) : (
            msgs.map((m, i) => (
              <div
                key={i}
                className="
                  space-y-1
                "
              >
                {/* AI */}

                {m.from === "ai" && (
                  <>
                    <div
                      className="
                      text-xs
                      text-muted
                    "
                    >
                      🤖 AI Interviewer
                    </div>

                    <div
                      className="
                      chat-bubble-ai
                    "
                    >
                      {m.text}
                    </div>
                  </>
                )}

                {/* USER */}

                {m.from === "user" && (
                  <>
                    <div
                      className="
                      text-xs
                      text-muted
                      text-right
                    "
                    >
                      Candidate
                    </div>

                    <div
                      className="
                      chat-bubble-user
                    "
                    >
                      {m.text}
                    </div>
                  </>
                )}

                {/* EVALUATION */}

                {m.from === "eval" && (
                  <>
                    <div
                      className="
                      text-xs
                      text-muted
                    "
                    >
                      🤖 AI Evaluator
                    </div>

                    <div
                      className="
                      chat-bubble-ai
                      border-accent3/25
                      bg-accent3/5
                    "
                    >
                      <div
                        className="
                        flex
                        gap-5
                        flex-wrap
                        text-xs
                        mb-2
                      "
                      >
                        <span>
                          🎯 Technical: <strong>{m.scores.tech}</strong>
                        </span>

                        <span>
                          💬 Communication: <strong>{m.scores.comm}</strong>
                        </span>

                        <span>
                          🧠 Confidence: <strong>{m.scores.conf}</strong>
                        </span>
                      </div>

                      <div
                        className="
                        text-xs
                        text-muted
                      "
                      >
                        {m.feedback}
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        {/* INPUT */}

        <div
          className="
          flex
          gap-3
        "
        >
          <input
            className="
              form-ctrl
              flex-1
            "
            placeholder="
              Type your answer...
            "
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                submitAnswer();
              }
            }}
          />

          <button
            onClick={submitAnswer}
            disabled={submitting || !answer.trim()}
            className="
              btn-primary
              px-4
            "
          >
            {submitting ? <Spinner size={14} /> : <Send size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}
