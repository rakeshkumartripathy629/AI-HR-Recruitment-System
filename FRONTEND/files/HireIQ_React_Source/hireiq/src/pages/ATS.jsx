import { useState, useEffect } from "react";

import { atsAPI, resumeAPI } from "../api";

import { useApp } from "../context/AppContext";

import { ScoreRing, SectionHeader, Spinner } from "../components/UI";

export default function ATS() {
  const { navigate, toast } = useApp();

  // ===================================================
  // STATES
  // ===================================================

  const [loading, setLoading] = useState(false);

  const [resumeLoading, setResumeLoading] = useState(true);

  const [resumes, setResumes] = useState([]);

  const [resumeId, setResumeId] = useState("");

  const [jd, setJd] = useState(
    "Looking for Node.js backend developer with MongoDB, Redis, AI and Docker experience",
  );

  // ===================================================
  // PERSIST RESULT
  // ===================================================

  const [result, setResult] = useState(() => {
    const saved = localStorage.getItem("ats_result");

    return saved ? JSON.parse(saved) : null;
  });

  // ===================================================
  // PERSIST EVALUATIONS
  // ===================================================

  const [evaluations, setEvaluations] = useState(() => {
    const saved = localStorage.getItem("ats_evaluations");

    return saved ? JSON.parse(saved) : [];
  });

  // ===================================================
  // SAVE RESULT
  // ===================================================

  useEffect(() => {
    localStorage.setItem(
      "ats_result",

      JSON.stringify(result),
    );
  }, [result]);

  // ===================================================
  // SAVE EVALUATIONS
  // ===================================================

  useEffect(() => {
    localStorage.setItem(
      "ats_evaluations",

      JSON.stringify(evaluations),
    );
  }, [evaluations]);

  // ===================================================
  // FETCH RESUMES
  // ===================================================

  const fetchResumes = async () => {
    try {
      setResumeLoading(true);

      const response = await resumeAPI.list();

      const resumeData = response?.data?.data || [];

      setResumes(resumeData);

      // Auto select first resume
      if (resumeData.length > 0) {
        setResumeId(resumeData[0]._id);
      }
    } catch (error) {
      console.error(error);

      toast("Failed to fetch resumes");
    } finally {
      setResumeLoading(false);
    }
  };

  // ===================================================
  // LOAD DATA
  // ===================================================

  useEffect(() => {
    fetchResumes();
  }, []);

  // ===================================================
  // RUN ATS
  // ===================================================

  const runATS = async () => {
    if (!resumeId) {
      toast("Please select a resume");

      return;
    }

    try {
      setLoading(true);

      const response = await atsAPI.evaluate(resumeId, jd);

      // SAFE RESPONSE
      const atsResult = response?.data?.data || response?.data?.result || null;

      if (!atsResult) {
        toast("Invalid ATS response");

        return;
      }

      // SAVE RESULT
      setResult(atsResult);

      // SAVE HISTORY
      setEvaluations((prev) => [atsResult, ...prev]);

      toast("✅ ATS Evaluation Complete");
    } catch (error) {
      console.error(error);

      toast(error?.message || "ATS evaluation failed");
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // CLEAR HISTORY
  // ===================================================

  const clearHistory = () => {
    localStorage.removeItem("ats_result");

    localStorage.removeItem("ats_evaluations");

    setResult(null);

    setEvaluations([]);

    toast("ATS history cleared");
  };

  // ===================================================
  // SCORE COLOR
  // ===================================================

  const scoreColor =
    result?.atsScore >= 80
      ? "#10b981"
      : result?.atsScore >= 60
        ? "#f59e0b"
        : "#f43f5e";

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
          TOP GRID
      =================================================== */}

      <div
        className="
        grid
        grid-cols-1
        lg:grid-cols-2
        gap-5
        mb-5
      "
      >
        {/* ===================================================
            ATS FORM
        =================================================== */}

        <div className="card">
          <SectionHeader
            title="🎯 ATS Evaluation"
            sub="AI-powered semantic matching"
          />

          {/* RESUME SELECT */}

          <div className="mb-4">
            <label
              className="
              block
              text-xs
              text-muted
              uppercase
              tracking-wider
              mb-1.5
            "
            >
              Resume
            </label>

            {resumeLoading ? (
              <div
                className="
                flex items-center gap-2
                text-sm text-muted
              "
              >
                <Spinner size={14} />
                Loading resumes...
              </div>
            ) : (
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
            )}
          </div>

          {/* JOB DESCRIPTION */}

          <div className="mb-5">
            <label
              className="
              block
              text-xs
              text-muted
              uppercase
              tracking-wider
              mb-1.5
            "
            >
              Job Description
            </label>

            <textarea
              className="
                form-ctrl
                min-h-[140px]
              "
              value={jd}
              onChange={(e) => setJd(e.target.value)}
            />
          </div>

          {/* BUTTON */}

          <button
            onClick={runATS}
            disabled={loading}
            className="
              btn-primary
              w-full
              justify-center
              py-3
            "
          >
            {loading ? <Spinner size={14} /> : "Run ATS Evaluation →"}
          </button>
        </div>

        {/* ===================================================
            RESULT
        =================================================== */}

        <div className="card">
          <SectionHeader title="📊 ATS Result" />

          {result ? (
            <>
              {/* SCORE */}

              <div
                className="
                flex
                items-center
                gap-5
                mb-6
              "
              >
                <ScoreRing score={result?.atsScore || 0} color={scoreColor} />

                <div>
                  <div
                    className="
                    font-syne
                    text-2xl
                    font-black
                  "
                  >
                    ATS Score: {result?.atsScore || 0}
                  </div>

                  <span
                    className={`
                    badge
                    mt-1.5

                    ${
                      result?.atsScore >= 80
                        ? "badge-green"
                        : result?.atsScore >= 60
                          ? "badge-warn"
                          : "badge-red"
                    }
                  `}
                  >
                    {result?.atsScore >= 80
                      ? "✅ Strong Match"
                      : result?.atsScore >= 60
                        ? "⚠️ Average Match"
                        : "❌ Weak Match"}
                  </span>
                </div>
              </div>

              {/* MATCHED */}

              <div className="mb-4">
                <div
                  className="
                  text-xs
                  text-muted
                  uppercase
                  tracking-wider
                  mb-2
                "
                >
                  ✅ Matched Skills
                </div>

                <div
                  className="
                  flex
                  flex-wrap
                "
                >
                  {(result?.matchedSkills || []).map((skill) => (
                    <span
                      key={skill}
                      className="
                          skill-tag
                        "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* MISSING */}

              <div className="mb-5">
                <div
                  className="
                  text-xs
                  text-muted
                  uppercase
                  tracking-wider
                  mb-2
                "
                >
                  ❌ Missing Skills
                </div>

                <div
                  className="
                  flex
                  flex-wrap
                "
                >
                  {(result?.missingSkills || []).map((skill) => (
                    <span
                      key={skill}
                      className="
                          skill-tag-miss
                        "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* RECOMMENDATION */}

              <div
                className="
                p-4
                rounded-xl
                bg-surface2
                border
                border-border
                mb-5
              "
              >
                <div
                  className="
                  text-xs
                  text-muted
                  uppercase
                  mb-1
                "
                >
                  AI Recommendation
                </div>

                <div
                  className="
                  text-sm
                "
                >
                  {result?.recommendation || "No recommendation"}
                </div>
              </div>

              {/* ACTIONS */}

              <div
                className="
                flex
                gap-3
                flex-wrap
              "
              >
                <button
                  onClick={() => navigate("interviews")}
                  className="
                    btn-success
                  "
                >
                  Proceed to Interview →
                </button>

                <button
                  onClick={clearHistory}
                  className="
                    btn-danger-soft
                  "
                >
                  Clear History
                </button>
              </div>
            </>
          ) : (
            <div
              className="
              flex
              items-center
              justify-center
              py-12
              text-muted
              text-sm
            "
            >
              Run ATS evaluation to see results
            </div>
          )}
        </div>
      </div>

      {/* ===================================================
          RECENT EVALUATIONS
      =================================================== */}

      <div className="card">
        <SectionHeader
          title="📋 Recent Evaluations"
          sub="Real ATS evaluations"
        />

        {evaluations.length === 0 ? (
          <div
            className="
            text-center
            py-14
            text-muted
          "
          >
            No evaluations found
          </div>
        ) : (
          <div
            className="
            overflow-x-auto
          "
          >
            <table
              className="
              w-full
              text-sm
            "
            >
              <thead>
                <tr>
                  {[
                    "ATS Score",
                    "Matched Skills",
                    "Missing Skills",
                    "Recommendation",
                  ].map((h) => (
                    <th
                      key={h}
                      className="
                        text-left
                        px-4
                        py-3
                        border-b
                        border-border
                        text-xs
                        uppercase
                        tracking-wide
                        text-muted
                      "
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {evaluations.filter(Boolean).map((evaluation, i) => (
                  <tr
                    key={i}
                    className="
                        border-b
                        border-border
                      "
                  >
                    {/* SCORE */}

                    <td
                      className="
                        px-4
                        py-4
                        font-bold
                      "
                    >
                      {evaluation?.atsScore || 0}
                    </td>

                    {/* MATCHED */}

                    <td
                      className="
                        px-4
                        py-4
                      "
                    >
                      {(evaluation?.matchedSkills || []).map((skill) => (
                        <span
                          key={skill}
                          className="
                                skill-tag
                              "
                        >
                          {skill}
                        </span>
                      ))}
                    </td>

                    {/* MISSING */}

                    <td
                      className="
                        px-4
                        py-4
                      "
                    >
                      {(evaluation?.missingSkills || []).map((skill) => (
                        <span
                          key={skill}
                          className="
                                skill-tag-miss
                              "
                        >
                          {skill}
                        </span>
                      ))}
                    </td>

                    {/* RECOMMEND */}

                    <td
                      className="
                        px-4
                        py-4
                      "
                    >
                      {evaluation?.recommendation || "No recommendation"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
