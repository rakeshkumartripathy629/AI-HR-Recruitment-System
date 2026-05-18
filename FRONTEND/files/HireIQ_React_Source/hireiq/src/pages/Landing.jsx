import { useApp } from '../context/AppContext'

const FEATURES = [
  { id:'resumes',    icon:'📄', color:'rgba(0,212,255,.1)',   title:'AI Resume Parsing',      desc:'Upload PDFs and extract skills, experience, education via Groq AI.' },
  { id:'ats',        icon:'🎯', color:'rgba(124,58,237,.1)',  title:'ATS Scoring Engine',     desc:'Semantic skill matching against JDs with AI-generated recommendations.' },
  { id:'interviews', icon:'🤖', color:'rgba(16,185,129,.1)', title:'AI Interviews',          desc:'Dynamic question generation + technical, communication & confidence scoring.' },
  { id:'rag',        icon:'🔍', color:'rgba(245,158,11,.1)', title:'RAG Candidate Search',   desc:'Natural language recruiter search using vector similarity & RAG.' },
  { id:'jobs',       icon:'💼', color:'rgba(16,185,129,.1)', title:'Job Postings',           desc:'Create & manage job postings. Link JDs to ATS pipeline seamlessly.' },
  { id:'pipeline',   icon:'🏗️', color:'rgba(0,212,255,.1)',  title:'Hiring Pipeline',        desc:'Kanban-style pipeline: Applied → Shortlisted → Interviewed → Hired.' },
  { id:'analytics',  icon:'📊', color:'rgba(124,58,237,.1)', title:'Analytics & Reports',    desc:'Funnel metrics, time-to-hire, cost analysis and downloadable reports.' },
  { id:'embeddings', icon:'⚛️', color:'rgba(244,63,94,.1)',  title:'Semantic Embeddings',    desc:'HuggingFace vector embeddings stored in MongoDB Atlas for fast matching.' },
  { id:'queue',      icon:'⚙️', color:'rgba(16,185,129,.1)', title:'Queue Architecture',     desc:'BullMQ + Redis powered async processing across 5 specialized queues.' },
]

const FLOW = [
  { n:1, title:'Candidate Upload Resume',    sub:'POST /resumes/upload — multipart/form-data', id:'resumes',    badge:'Active',  bc:'badge-blue' },
  { n:2, title:'Resume Queue Processing',    sub:'BullMQ — resume-processing queue',           id:'queue',      badge:'Queue',   bc:'badge-warn' },
  { n:3, title:'AI Resume Parsing',          sub:'Groq AI extracts skills, education, projects',id:'resumes',   badge:'AI',      bc:'badge-purple' },
  { n:4, title:'Embedding Generation',       sub:'HuggingFace → MongoDB Vector Storage',       id:'embeddings', badge:'Vector',  bc:'badge-blue' },
  { n:5, title:'Recruiter Semantic Search',  sub:'RAG — natural language candidate discovery', id:'rag',        badge:'RAG',     bc:'badge-green' },
  { n:6, title:'ATS Evaluation',             sub:'POST /ats/evaluate — score + skill match',   id:'ats',        badge:'AI',      bc:'badge-purple' },
  { n:7, title:'AI Interview',               sub:'Dynamic Q&A + evaluation scoring',           id:'interviews', badge:'AI',      bc:'badge-green' },
  { n:8, title:'Final Hiring Recommendation',sub:'AI-generated summary with final score',      id:'pipeline',   badge:'Done',    bc:'badge-green' },
]

export default function Landing() {
  const { navigate } = useApp()
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="text-center px-8 pt-20 pb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-accent/8 border border-accent/20 rounded-full text-xs text-accent mb-7">
          ⚡ Powered by Groq AI + HuggingFace Embeddings
        </div>
        <h1 className="font-syne text-5xl md:text-6xl font-black leading-tight tracking-tight mb-5">
          Next-Gen{' '}
          <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
            AI Recruitment
          </span>
          <br/>Platform
        </h1>
        <p className="text-base text-muted max-w-xl mx-auto mb-9 leading-relaxed">
          Automate your entire hiring pipeline — from resume parsing to AI interviews — with enterprise-grade intelligence and real-time queue processing.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <button onClick={() => navigate('dashboard')} className="btn-primary px-6 py-3 text-base">
            🚀 Open Dashboard
          </button>
          <button onClick={() => navigate('auth')} className="btn-ghost px-6 py-3 text-base">
            Sign In / Register →
          </button>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="px-8 pb-16">
        <div className="text-center mb-8">
          <h2 className="font-syne text-2xl font-bold mb-2">Everything You Need</h2>
          <p className="text-sm text-muted">All modules connected, all APIs integrated</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(f => (
            <div key={f.id}
              onClick={() => navigate(f.id)}
              className="bg-card border border-border rounded-2xl p-7 text-center cursor-pointer transition-all duration-300 hover:border-accent/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5"
            >
              <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl" style={{ background: f.color }}>
                {f.icon}
              </div>
              <h3 className="font-syne text-sm font-bold mb-2">{f.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Project Flow */}
      <div className="px-8 pb-20">
        <div className="mb-6">
          <h2 className="font-syne text-xl font-bold">Complete Project Flow</h2>
          <p className="text-sm text-muted mt-1">End-to-end hiring automation pipeline</p>
        </div>
        <div className="max-w-2xl">
          {FLOW.map((step, i) => (
            <div key={step.n}>
              <div
                onClick={() => navigate(step.id)}
                className="flex items-center gap-4 p-4 bg-surface2 rounded-xl border border-border hover:border-accent/40 cursor-pointer transition-all duration-200 hover:bg-surface2/80"
              >
                <div className="w-8 h-8 rounded-full bg-accent/10 border-2 border-accent text-accent flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {step.n}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{step.title}</div>
                  <div className="text-xs text-muted mt-0.5">{step.sub}</div>
                </div>
                <span className={`badge ${step.bc} ml-auto`}>{step.badge}</span>
              </div>
              {i < FLOW.length - 1 && (
                <div className="text-muted text-center py-1 text-lg">↓</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
