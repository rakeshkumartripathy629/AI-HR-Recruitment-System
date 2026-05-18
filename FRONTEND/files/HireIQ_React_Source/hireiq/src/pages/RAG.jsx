import { useState, useEffect } from "react";

import { ragAPI } from "../api";

import { useApp } from "../context/AppContext";

import { SectionHeader, Spinner } from "../components/UI";

import { Search } from "lucide-react";

// ===================================================
// SUGGESTIONS
// ===================================================

const SUGGESTIONS = [
  "Find backend developers with Node.js, Redis, MongoDB and AI experience under 10 LPA",

  "React frontend developers with TypeScript and 2+ years experience",

  "DevOps engineers with Docker, Kubernetes and CI/CD knowledge",
];

// ===================================================
// COMPONENT
// ===================================================

export default function RAG() {
  const { navigate, toast } = useApp();

  // ===================================================
  // STATES
  // ===================================================

  const [query, setQuery] = useState(() => {
    return localStorage.getItem("rag_query") || SUGGESTIONS[0];
  });

  const [loading, setLoading] = useState(false);

  // ===================================================
  // PERSIST RESULTS
  // ===================================================

  const [results, setResults] = useState(() => {
    const saved = localStorage.getItem("rag_results");

    return saved ? JSON.parse(saved) : [];
  });

  // ===================================================
  // SAVE QUERY
  // ===================================================

  useEffect(() => {
    localStorage.setItem(
      "rag_query",

      query,
    );
  }, [query]);

  // ===================================================
  // SAVE RESULTS
  // ===================================================

  useEffect(() => {
    localStorage.setItem(
      "rag_results",

      JSON.stringify(results),
    );
  }, [results]);

  // ===================================================
  // SEARCH
  // ===================================================

  const doSearch = async () => {
    if (!query.trim()) {
      toast("Please enter search query");

      return;
    }

    try {
      setLoading(true);

      const response = await ragAPI.search(query);

      // =================================================
      // SAFE RESPONSE
      // =================================================

      const candidates =
        response?.data?.data?.topCandidates ||
        response?.data?.result?.topCandidates ||
        response?.data?.topCandidates ||
        response?.data?.data ||
        [];

      setResults(candidates);

      toast("🔍 Candidate search completed");
    } catch (error) {
      console.error(error);

      toast(
        error?.response?.data?.message || error?.message || "RAG search failed",
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // CLEAR SEARCH
  // ===================================================

  const clearSearch = () => {
    localStorage.removeItem("rag_results");

    localStorage.removeItem("rag_query");

    setResults([]);

    setQuery(SUGGESTIONS[0]);

    toast("RAG history cleared");
  };

  // ===================================================
  // SCORE STYLE
  // ===================================================

  const getScoreClass = (score) => {
    if (score >= 85) return "text-accent3";

    if (score >= 70) return "text-warn";

    return "text-danger";
  };

  // ===================================================
  // RECOMMENDATION
  // ===================================================

  const getRecommendation = (score) => {
    if (score >= 85) {
      return {
        cls: "badge-green",

        text: "✅ Highly Recommended",
      };
    }

    if (score >= 70) {
      return {
        cls: "badge-blue",

        text: "👍 Recommended",
      };
    }

    return {
      cls: "badge-warn",

      text: "⚠️ Review Required",
    };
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
          SEARCH CARD
      =================================================== */}

      <div
        className="
        card
        mb-6
      "
      >
        <SectionHeader
          title="
            🔍 RAG Recruiter Intelligence
          "
          sub="
            Natural language candidate search using vector similarity + Retrieval-Augmented Generation
          "
        />

        {/* SEARCH */}

        <div
          className="
          flex
          gap-3
          mb-3
        "
        >
          <input
            className="
              form-ctrl
              flex-1
              py-3.5
            "
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                doSearch();
              }
            }}
            placeholder="
              Describe the candidate you're looking for...
            "
          />

          <button
            onClick={doSearch}
            disabled={loading}
            className="
              btn-primary
              px-5
            "
          >
            {loading ? (
              <Spinner size={14} />
            ) : (
              <>
                <Search size={14} />
                Search
              </>
            )}
          </button>

          {/* CLEAR */}

          <button
            onClick={clearSearch}
            className="
              btn-danger-soft
            "
          >
            Clear
          </button>
        </div>

        {/* SUGGESTIONS */}

        <div
          className="
          flex
          flex-wrap
          gap-2
        "
        >
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => {
                setQuery(s);
              }}
              className="
                  text-xs
                  px-3
                  py-1.5
                  bg-surface2
                  border
                  border-border
                  rounded-lg
                  text-muted
                  hover:text-accent
                  hover:border-accent/30
                  transition-all
                "
            >
              {s.slice(0, 50)}
              ...
            </button>
          ))}
        </div>
      </div>

      {/* ===================================================
          RESULTS
      =================================================== */}

      {results.length > 0 ? (
        <>
          <SectionHeader
            title="
              🎯 Top Candidates Found
            "
            sub="
              AI-ranked by vector similarity + RAG intelligence
            "
          >
            <span
              className="
              badge
              badge-blue
            "
            >
              {results.length} results
            </span>
          </SectionHeader>

          <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-5
          "
          >
            {results.map((candidate, i) => {
              const score = candidate?.score || 0;

              const rec = getRecommendation(score);

              return (
                <div
                  key={candidate?._id || i}
                  className="
                      bg-card
                      border
                      border-border
                      rounded-2xl
                      p-5
                      cursor-pointer
                      transition-all
                      duration-200
                      hover:border-accent/30
                      hover:-translate-y-1
                      hover:shadow-xl
                      hover:shadow-accent/5
                    "
                  onClick={() => navigate("ats")}
                >
                  {/* TOP */}

                  <div
                    className="
                      flex
                      items-start
                      gap-3.5
                      mb-4
                    "
                  >
                    {/* AVATAR */}

                    <div
                      className="
                        w-12
                        h-12
                        rounded-full
                        bg-gradient-to-br
                        from-accent
                        to-accent2
                        flex
                        items-center
                        justify-center
                        text-base
                        font-bold
                        text-white
                        flex-shrink-0
                      "
                    >
                      {(candidate?.name || "?")[0]}
                    </div>

                    {/* INFO */}

                    <div
                      className="
                        flex-1
                        min-w-0
                      "
                    >
                      <div
                        className="
                          font-semibold
                          text-sm
                          truncate
                        "
                      >
                        {candidate?.name || "Unknown"}
                      </div>

                      <div
                        className="
                          text-xs
                          text-muted
                          mt-0.5
                        "
                      >
                        {candidate?.role || "Candidate"}
                      </div>
                    </div>

                    {/* SCORE */}

                    <div
                      className="
                        text-right
                        flex-shrink-0
                      "
                    >
                      <div
                        className={`
                          font-syne
                          text-2xl
                          font-black

                          ${getScoreClass(score)}
                        `}
                      >
                        {score}
                      </div>

                      <div
                        className="
                          text-[10px]
                          text-muted
                        "
                      >
                        score
                      </div>
                    </div>
                  </div>

                  {/* SKILLS */}

                  <div
                    className="
                      flex
                      flex-wrap
                      mb-3
                    "
                  >
                    {(candidate?.skills || []).map((skill) => (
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

                  {/* DETAILS */}

                  <div
                    className="
                      text-xs
                      text-muted
                      mb-3
                      space-y-1
                    "
                  >
                    <div>
                      💪 {candidate?.strengths || "Strong technical profile"}
                    </div>

                    <div>
                      ⚠️ {candidate?.weakness || "No weaknesses detected"}
                    </div>
                  </div>

                  {/* RECOMMEND */}

                  <span
                    className={`
                      badge
                      ${rec.cls}
                    `}
                  >
                    {rec.text}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        !loading && (
          <div
            className="
            card
            text-center
            py-16
            text-muted
          "
          >
            Search candidates using AI-powered RAG
          </div>
        )
      )}
    </div>
  );
}
