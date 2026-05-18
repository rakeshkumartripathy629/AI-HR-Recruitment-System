import { useState, useEffect } from "react";

import { orgAPI } from "../api";

import { useApp } from "../context/AppContext";

import { SectionHeader, Spinner, ApiPill } from "../components/UI";

// ===================================================
// PIPELINE COLUMNS
// ===================================================

const COLS = [
  {
    id: "applied",
    label: "📥 Applied",
    color: "text-muted",
    borderColor: "border-border",
  },

  {
    id: "shortlisted",
    label: "⭐ Shortlisted",
    color: "text-accent",
    borderColor: "border-accent/30",
  },

  {
    id: "interviewed",
    label: "🤖 Interviewed",
    color: "text-violet-400",
    borderColor: "border-accent2/30",
  },

  {
    id: "hired",
    label: "✅ Hired",
    color: "text-accent3",
    borderColor: "border-accent3/30",
  },

  {
    id: "rejected",
    label: "❌ Rejected",
    color: "text-danger",
    borderColor: "border-danger/30",
  },
];

// ===================================================
// COMPONENT
// ===================================================

export default function Pipeline() {
  const { toast } = useApp();

  // ===================================================
  // STATES
  // ===================================================

  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem("pipeline_data");

    return saved
      ? JSON.parse(saved)
      : {
          applied: [],

          shortlisted: [],

          interviewed: [],

          hired: [],

          rejected: [],
        };
  });

  const [loading, setLoading] = useState(false);

  // ===================================================
  // SAVE STORAGE
  // ===================================================

  useEffect(() => {
    localStorage.setItem(
      "pipeline_data",

      JSON.stringify(cards),
    );
  }, [cards]);

  // ===================================================
  // FETCH PIPELINE
  // ===================================================

  const fetchPipeline = async () => {
    try {
      setLoading(true);

      const response = await orgAPI.pipeline();

      const data = response?.data?.data || response?.data || {};

      setCards({
        applied: data?.applied || [],

        shortlisted: data?.shortlisted || [],

        interviewed: data?.interviewed || [],

        hired: data?.hired || [],

        rejected: data?.rejected || [],
      });
    } catch (error) {
      console.error(error);

      toast(
        error?.response?.data?.message ||
          error?.message ||
          "Pipeline fetch failed",
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // INITIAL LOAD
  // ===================================================

  useEffect(() => {
    fetchPipeline();
  }, []);

  // ===================================================
  // MOVE CARD
  // ===================================================

  const moveCard = async (card, fromCol, toCol) => {
    try {
      // =================================================
      // OPTIMISTIC UPDATE
      // =================================================

      setCards((prev) => ({
        ...prev,

        [fromCol]: prev[fromCol].filter((c) => c._id !== card._id),

        [toCol]: [...prev[toCol], card],
      }));

      // =================================================
      // SHORTLIST
      // =================================================

      if (toCol === "shortlisted") {
        await orgAPI.shortlist(
          card._id,

          card?.jobId,
        );
      }

      // =================================================
      // HIRING DECISION
      // =================================================

      if (toCol === "hired" || toCol === "rejected") {
        await orgAPI.decide(
          card._id,

          toCol,
        );
      }

      toast(`✅ ${card.name} moved to ${toCol}`);
    } catch (error) {
      console.error(error);

      toast(
        error?.response?.data?.message ||
          error?.message ||
          "Pipeline update failed",
      );

      // =================================================
      // ROLLBACK
      // =================================================

      fetchPipeline();
    }
  };

  // ===================================================
  // TOTAL
  // ===================================================

  const totalCards = Object.values(cards).flat().length;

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
          HEADER
      =================================================== */}

      <SectionHeader
        title="
          🏗️ Hiring Pipeline
        "
        sub="
          Real-time AI recruitment workflow
        "
      >
        <span
          className="
          badge
          badge-blue
        "
        >
          {totalCards} candidates
        </span>
      </SectionHeader>

      {/* ===================================================
          LOADING
      =================================================== */}

      {loading ? (
        <div
          className="
          card
          flex
          items-center
          justify-center
          py-20
        "
        >
          <Spinner size={20} />
        </div>
      ) : (
        <>
          {/* ===================================================
              BOARD
          =================================================== */}

          <div
            className="
            flex
            gap-4
            overflow-x-auto
            pb-4
          "
          >
            {COLS.map((col) => (
              <div
                key={col.id}
                className={`
                  kanban-col
                  min-w-[260px]
                  flex-shrink-0
                  border

                  ${col.borderColor}
                `}
              >
                {/* HEADER */}

                <div
                  className="
                  flex
                  items-center
                  justify-between
                  mb-4
                "
                >
                  <div
                    className={`
                    font-syne
                    font-bold
                    text-sm

                    ${col.color}
                  `}
                  >
                    {col.label}
                  </div>

                  <span
                    className="
                    badge
                    badge-muted
                  "
                  >
                    {cards[col.id]?.length || 0}
                  </span>
                </div>

                {/* ===================================================
                    CARDS
                =================================================== */}

                <div
                  className="
                  space-y-3
                "
                >
                  {(cards[col.id] || []).map((card) => (
                    <div
                      key={card._id}
                      className="
                          kanban-card
                        "
                    >
                      {/* TOP */}

                      <div
                        className="
                          flex
                          items-start
                          gap-2.5
                          mb-2.5
                        "
                      >
                        {/* AVATAR */}

                        <div
                          className="
                            w-8
                            h-8
                            rounded-full
                            bg-gradient-to-br
                            from-accent
                            to-accent2
                            flex
                            items-center
                            justify-center
                            text-xs
                            font-bold
                            text-white
                            flex-shrink-0
                          "
                        >
                          {(card?.name || "?")[0]}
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
                              font-medium
                              text-xs
                              truncate
                            "
                          >
                            {card?.name || "Unknown"}
                          </div>

                          <div
                            className="
                              text-[10px]
                              text-muted
                            "
                          >
                            {card?.role || "Candidate"}
                          </div>
                        </div>

                        {/* SCORE */}

                        <div
                          className={`
                            font-syne
                            font-bold
                            text-sm

                            ${
                              card?.score >= 80
                                ? "text-accent3"
                                : card?.score >= 60
                                  ? "text-warn"
                                  : "text-danger"
                            }
                          `}
                        >
                          {card?.score || 0}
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
                        {(card?.skills || []).slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="
                                  skill-tag
                                  text-[10px]
                                  px-1.5
                                  py-0.5
                                "
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      {/* ===================================================
                            ACTIONS
                        =================================================== */}

                      <div
                        className="
                          flex
                          flex-wrap
                          gap-1
                        "
                      >
                        {/* SHORTLIST */}

                        {col.id === "applied" && (
                          <button
                            onClick={() =>
                              moveCard(
                                card,

                                col.id,

                                "shortlisted",
                              )
                            }
                            className="
                                text-[10px]
                                px-2
                                py-1
                                bg-accent/10
                                text-accent
                                border
                                border-accent/20
                                rounded-md
                                hover:bg-accent/20
                              "
                          >
                            Shortlist
                          </button>
                        )}

                        {/* INTERVIEW */}

                        {col.id === "shortlisted" && (
                          <button
                            onClick={() =>
                              moveCard(
                                card,

                                col.id,

                                "interviewed",
                              )
                            }
                            className="
                                text-[10px]
                                px-2
                                py-1
                                bg-accent2/10
                                text-violet-400
                                border
                                border-accent2/20
                                rounded-md
                              "
                          >
                            Interview
                          </button>
                        )}

                        {/* FINAL */}

                        {col.id === "interviewed" && (
                          <>
                            <button
                              onClick={() =>
                                moveCard(
                                  card,

                                  col.id,

                                  "hired",
                                )
                              }
                              className="
                                  text-[10px]
                                  px-2
                                  py-1
                                  bg-accent3/10
                                  text-accent3
                                  border
                                  border-accent3/20
                                  rounded-md
                                "
                            >
                              Hire ✅
                            </button>

                            <button
                              onClick={() =>
                                moveCard(
                                  card,

                                  col.id,

                                  "rejected",
                                )
                              }
                              className="
                                  text-[10px]
                                  px-2
                                  py-1
                                  bg-danger/10
                                  text-danger
                                  border
                                  border-danger/20
                                  rounded-md
                                "
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* EMPTY */}

                  {(cards[col.id] || []).length === 0 && (
                    <div
                      className="
                      text-center
                      py-8
                      text-xs
                      text-muted
                      border
                      border-dashed
                      border-border
                      rounded-xl
                    "
                    >
                      No candidates
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* ===================================================
              API PILLS
          =================================================== */}

          <div
            className="
            mt-4
            flex
            gap-2
          "
          >
            <ApiPill method="GET" path="/api/v1/recruiter/pipeline" />

            <ApiPill method="POST" path="/api/v1/recruiter/shortlist" />

            <ApiPill method="POST" path="/api/v1/recruiter/hiring-decision" />
          </div>
        </>
      )}
    </div>
  );
}
