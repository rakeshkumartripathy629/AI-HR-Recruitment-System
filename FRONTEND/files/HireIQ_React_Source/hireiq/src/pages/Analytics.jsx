import { useState, useEffect } from "react";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { analyticsAPI } from "../api";

import { useApp } from "../context/AppContext";

import { SectionHeader, StatCard, ApiPill, Spinner } from "../components/UI";

// ===================================================
// TOOLTIP
// ===================================================

const TT = ({ active, payload, label }) => {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div
      className="
      bg-surface
      border
      border-border
      rounded-xl
      p-3
      text-xs
      shadow-xl
    "
    >
      <div
        className="
        font-medium
        mb-1.5
        text-htext
      "
      >
        {label}
      </div>

      {payload.map((p) => (
        <div
          key={p.dataKey}
          style={{
            color: p.fill || p.stroke,
          }}
          className="
            mb-0.5
          "
        >
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
};

// ===================================================
// COMPONENT
// ===================================================

export default function Analytics() {
  const { toast } = useApp();

  // ===================================================
  // STATES
  // ===================================================

  const [loading, setLoading] = useState(false);

  const [dashboard, setDashboard] = useState({
    stats: {},

    monthly: [],

    skills: [],

    funnel: [],

    atsBreakdown: [],
  });

  // ===================================================
  // FETCH ANALYTICS
  // ===================================================

  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      // ===============================================
      // DASHBOARD
      // ===============================================

      const dashboardRes = await analyticsAPI.dashboard();

      // ===============================================
      // FUNNEL
      // ===============================================

      const funnelRes = await analyticsAPI.funnel();

      // ===============================================
      // REPORTS
      // ===============================================

      const reportsRes = await analyticsAPI.reports();

      setDashboard({
        stats: dashboardRes?.data?.data?.stats || {},

        monthly: dashboardRes?.data?.data?.monthly || [],

        skills: reportsRes?.data?.data?.skills || [],

        atsBreakdown: reportsRes?.data?.data?.atsBreakdown || [],

        funnel: funnelRes?.data?.data || [],
      });
    } catch (error) {
      console.error(error);

      toast(
        error?.response?.data?.message ||
          error?.message ||
          "Analytics fetch failed",
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // LOAD
  // ===================================================

  useEffect(() => {
    fetchAnalytics();
  }, []);

  // ===================================================
  // EXPORT
  // ===================================================

  const exportReport = () => {
    toast("📥 Report exported");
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
          HEADER
      =================================================== */}

      <SectionHeader
        title="
          📊 Analytics & Reports
        "
        sub="
          Real-time recruitment intelligence dashboard
        "
      >
        <button
          onClick={exportReport}
          className="
            btn-primary
            btn-sm
          "
        >
          ⬇ Export Report
        </button>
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
              KPI STATS
          =================================================== */}

          <div
            className="
            grid
            grid-cols-2
            lg:grid-cols-4
            gap-4
            mb-6
          "
          >
            <StatCard
              icon="⏱️"
              num={dashboard?.stats?.avgTimeToHire || "0d"}
              label="
                Avg Time to Hire
              "
              change="
                realtime
              "
              color="blue"
            />

            <StatCard
              icon="💰"
              num={dashboard?.stats?.costPerHire || "₹0"}
              label="
                Cost Per Hire
              "
              change="
                realtime
              "
              color="green"
            />

            <StatCard
              icon="📈"
              num={dashboard?.stats?.conversionRate || "0%"}
              label="
                Conversion Rate
              "
              change="
                realtime
              "
              color="purple"
            />

            <StatCard
              icon="⭐"
              num={dashboard?.stats?.candidateSatisfaction || "0"}
              label="
                Candidate Satisfaction
              "
              change="
                realtime
              "
              color="red"
            />
          </div>

          {/* ===================================================
              CHARTS ROW 1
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
            {/* MONTHLY */}

            <div className="card">
              <div
                className="
                font-syne
                font-bold
                text-sm
                mb-4
              "
              >
                📈 Monthly Recruitment Trend
              </div>

              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={dashboard.monthly}>
                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip content={<TT />} />

                  <Line type="monotone" dataKey="resumes" stroke="#00d4ff" />

                  <Line type="monotone" dataKey="interviews" stroke="#7c3aed" />

                  <Line type="monotone" dataKey="hired" stroke="#10b981" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* FUNNEL */}

            <div className="card">
              <div
                className="
                font-syne
                font-bold
                text-sm
                mb-4
              "
              >
                🔽 Hiring Funnel
              </div>

              <div
                className="
                space-y-2
              "
              >
                {dashboard.funnel.map((d) => {
                  const pct = Math.round(
                    (d.value / dashboard.funnel?.[0]?.value) * 100,
                  );

                  return (
                    <div key={d.name}>
                      <div
                        className="
                          flex
                          justify-between
                          text-xs
                          mb-1
                        "
                      >
                        <span>{d.name}</span>

                        <span>
                          {d.value} ({pct}%)
                        </span>
                      </div>

                      <div
                        className="
                          h-1.5
                          bg-border
                          rounded-full
                          overflow-hidden
                        "
                      >
                        <div
                          className="
                              h-full
                              rounded-full
                            "
                          style={{
                            width: `${pct}%`,
                            background: d.fill,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ===================================================
              CHARTS ROW 2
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
            {/* SKILLS */}

            <div className="card">
              <div
                className="
                font-syne
                font-bold
                text-sm
                mb-4
              "
              >
                🛠️ Top Skills
              </div>

              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={dashboard.skills} layout="vertical">
                  <XAxis type="number" />

                  <YAxis type="category" dataKey="skill" />

                  <Tooltip content={<TT />} />

                  <Bar dataKey="count">
                    {dashboard.skills.map((_, i) => (
                      <Cell
                        key={i}
                        fill={i % 2 === 0 ? "#00d4ff" : "#7c3aed"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* ATS BREAKDOWN */}

            <div className="card">
              <div
                className="
                font-syne
                font-bold
                text-sm
                mb-4
              "
              >
                🎯 ATS Score Breakdown
              </div>

              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={dashboard.atsBreakdown}
                    innerRadius={50}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {dashboard.atsBreakdown.map((d, i) => (
                      <Cell key={i} fill={d.fill} />
                    ))}
                  </Pie>

                  <Tooltip content={<TT />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ===================================================
              API
          =================================================== */}

          <div
            className="
            flex
            gap-2
          "
          >
            <ApiPill method="GET" path="/api/v1/analytics/dashboard" />

            <ApiPill method="GET" path="/api/v1/analytics/funnel" />

            <ApiPill method="GET" path="/api/v1/analytics/reports" />
          </div>
        </>
      )}
    </div>
  );
}
