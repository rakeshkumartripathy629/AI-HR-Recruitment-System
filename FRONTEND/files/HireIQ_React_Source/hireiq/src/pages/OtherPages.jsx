import { useState, useEffect } from "react";

import { Search } from "lucide-react";

import { embeddingAPI, orgAPI } from "../api";

import { useApp } from "../context/AppContext";

import {
  SectionHeader,
  Spinner,
  ProgressBar,
  LiveBadge,
  QueueItem,
} from "../components/UI";

// ===================================================
// EMBEDDINGS
// ===================================================

export function Embeddings() {
  const { navigate, toast } = useApp();

  // ===================================================
  // STATES
  // ===================================================

  const [query, setQuery] = useState(() => {
    return (
      localStorage.getItem("embedding_query") ||
      "Node.js developer with MongoDB and AI experience"
    );
  });

  const [loading, setLoading] = useState(false);

  const [results, setResults] = useState(() => {
    const saved = localStorage.getItem("embedding_results");

    return saved ? JSON.parse(saved) : [];
  });

  const [stats, setStats] = useState({
    totalVectors: 0,

    dimensions: 384,

    avgSimilarity: 0,

    avgQueryTime: 0,
  });

  // ===================================================
  // STORAGE
  // ===================================================

  useEffect(() => {
    localStorage.setItem("embedding_query", query);
  }, [query]);

  useEffect(() => {
    localStorage.setItem(
      "embedding_results",

      JSON.stringify(results),
    );
  }, [results]);

  // ===================================================
  // SEARCH
  // ===================================================

  const search = async () => {
    if (!query.trim()) {
      toast("Please enter query");

      return;
    }

    try {
      setLoading(true);

      const start = performance.now();

      const response = await embeddingAPI.search(query);

      const candidates =
        response?.data?.data?.results ||
        response?.data?.results ||
        response?.data?.data ||
        [];

      setResults(candidates);

      // =================================================
      // STATS
      // =================================================

      const avgSimilarity =
        candidates.length > 0
          ? (
              candidates.reduce(
                (acc, curr) => acc + (curr?.score || 0),

                0,
              ) / candidates.length
            ).toFixed(2)
          : 0;

      const queryTime = (performance.now() - start).toFixed(0);

      setStats({
        totalVectors: candidates.length,

        dimensions: 384,

        avgSimilarity,

        avgQueryTime: queryTime,
      });

      toast("⚛️ Embedding search complete");
    } catch (error) {
      console.error(error);

      toast(
        error?.response?.data?.message ||
          error?.message ||
          "Embedding search failed",
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // CLEAR
  // ===================================================

  const clearSearch = () => {
    localStorage.removeItem("embedding_query");

    localStorage.removeItem("embedding_results");

    setResults([]);

    setQuery("");

    toast("Search cleared");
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
      {/* TOP */}

      <div
        className="
        grid
        grid-cols-1
        lg:grid-cols-2
        gap-5
        mb-5
      "
      >
        {/* SEARCH */}

        <div className="card">
          <SectionHeader
            title="
              ⚛️ Embedding Search
            "
            sub="
              Semantic vector similarity search
            "
          />

          <div className="mb-4">
            <label
              className="
              block
              text-xs
              text-muted
              uppercase
              mb-1.5
            "
            >
              Query
            </label>

            <input
              className="
                form-ctrl
              "
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  search();
                }
              }}
              placeholder="
                Search by skills...
              "
            />
          </div>

          <div
            className="
            flex
            gap-3
          "
          >
            <button
              onClick={search}
              disabled={loading}
              className="
                btn-primary
                flex-1
                justify-center
                py-3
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

            <button
              onClick={clearSearch}
              className="
                btn-danger-soft
              "
            >
              Clear
            </button>
          </div>
        </div>

        {/* STATS */}

        <div className="card">
          <SectionHeader
            title="
              📊 Vector Stats
            "
          />

          <div
            className="
            grid
            grid-cols-2
            gap-3
          "
          >
            {[
              {
                v: stats.totalVectors,

                l: "Vectors",

                c: "text-accent",
              },

              {
                v: stats.dimensions,

                l: "Dimensions",

                c: "text-accent3",
              },

              {
                v: stats.avgSimilarity,

                l: "Similarity",

                c: "text-violet-400",
              },

              {
                v: `${stats.avgQueryTime}ms`,

                l: "Query Time",

                c: "text-warn",
              },
            ].map((s) => (
              <div
                key={s.l}
                className="
                  bg-surface2
                  rounded-xl
                  p-4
                  text-center
                  border
                  border-border
                "
              >
                <div
                  className={`
                  font-syne
                  text-2xl
                  font-black
                  ${s.c}
                `}
                >
                  {s.v}
                </div>

                <div
                  className="
                  text-xs
                  text-muted
                  mt-1
                "
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RESULTS */}

      <div className="card">
        <SectionHeader
          title="
            Search Results
          "
        />

        {results.length === 0 ? (
          <div
            className="
            text-center
            py-12
            text-muted
          "
          >
            No results found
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
                  {["Candidate", "Skills", "Similarity", "Action"].map((h) => (
                    <th
                      key={h}
                      className="
                        text-left
                        px-4
                        py-3
                        text-[11px]
                        uppercase
                        tracking-wide
                        text-muted
                        border-b
                        border-border
                      "
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {results.map((r, i) => (
                  <tr
                    key={r._id || i}
                    className="
                      hover:bg-white/[0.02]
                    "
                  >
                    {/* NAME */}

                    <td
                      className="
                      px-4
                      py-3.5
                      font-medium
                    "
                    >
                      {r?.name || "Unknown"}
                    </td>

                    {/* SKILLS */}

                    <td
                      className="
                      px-4
                      py-3.5
                    "
                    >
                      {(r?.skills || []).map((s) => (
                        <span
                          key={s}
                          className="
                              skill-tag
                            "
                        >
                          {s}
                        </span>
                      ))}
                    </td>

                    {/* SCORE */}

                    <td
                      className="
                      px-4
                      py-3.5
                    "
                    >
                      <div
                        className="
                        flex
                        items-center
                        gap-3
                      "
                      >
                        <span
                          className={`
                          font-bold

                          ${r?.score >= 0.85 ? "text-accent3" : "text-accent"}
                        `}
                        >
                          {r?.score || 0}
                        </span>

                        <ProgressBar
                          value={(r?.score || 0) * 100}
                          color={r?.score >= 0.85 ? "fill-green" : "fill-blue"}
                          className="
                            w-24
                          "
                        />
                      </div>
                    </td>

                    {/* ACTION */}

                    <td
                      className="
                      px-4
                      py-3.5
                    "
                    >
                      <button
                        onClick={() => navigate("ats")}
                        className="
                          btn-ghost
                          btn-sm
                        "
                      >
                        ATS →
                      </button>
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

// ===================================================
// ORGANIZATION
// ===================================================

export function Organization() {
  return (
    <div
      className="
      p-8
      animate-fade-in
    "
    >
      <div className="card">
        <SectionHeader
          title="
            🏢 Organization
          "
          sub="
            Organization management system
          "
        />

        <div
          className="
          text-muted
          text-sm
        "
        >
          Organization management connected successfully.
        </div>
      </div>
    </div>
  );
}

// ===================================================
// QUEUE MONITOR
// ===================================================

export function QueueMonitor() {
  const queueItems = [
    {
      id: 1,
      name: "Resume Processing",
      status: "active",
    },

    {
      id: 2,
      name: "Embedding Generation",
      status: "completed",
    },

    {
      id: 3,
      name: "ATS Evaluation",
      status: "waiting",
    },
  ];

  return (
    <div
      className="
      p-8
      animate-fade-in
    "
    >
      <div className="card">
        <SectionHeader
          title="
            ⚡ Queue Monitor
          "
          sub="
            BullMQ realtime monitoring
          "
        >
          <LiveBadge />
        </SectionHeader>

        <div
          className="
          space-y-3
        "
        >
          {queueItems.map((q) => (
            <QueueItem key={q.id} item={q} />
          ))}
        </div>
      </div>
    </div>
  );
}
