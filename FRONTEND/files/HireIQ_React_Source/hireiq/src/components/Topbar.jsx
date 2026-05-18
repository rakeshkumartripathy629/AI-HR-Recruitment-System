import { Menu, Zap, Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'

const PAGE_TITLES = {
  landing: 'Home', dashboard: 'Dashboard', auth: 'Authentication',
  resumes: 'Resume Management', ats: 'ATS Evaluation', interviews: 'AI Interviews',
  rag: 'RAG Search', embeddings: 'Embeddings', organization: 'Organization',
  queue: 'Queue Monitor', jobs: 'Job Postings', pipeline: 'Hiring Pipeline',
  analytics: 'Analytics', notifications: 'Notifications'
}

export default function Topbar() {
  const { page, navigate, setSidebarOpen } = useApp()
  return (
    <div className="sticky top-0 bg-bg/85 backdrop-blur-xl border-b border-border px-6 h-16 flex items-center justify-between z-30">
      <div className="flex items-center gap-3">
        <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted hover:text-htext p-1">
          <Menu size={20} />
        </button>
        <h1 className="font-syne text-lg font-bold">{PAGE_TITLES[page] || page}</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-accent3/10 border border-accent3/20 rounded-full text-xs text-accent3">
          <span className="live-dot" /> Live
        </div>
        <button onClick={() => navigate('queue')} className="btn-ghost btn-sm hidden sm:inline-flex">
          <Zap size={13} /> Queues
        </button>
        <button onClick={() => navigate('resumes')} className="btn-primary btn-sm">
          <Plus size={13} /> Upload Resume
        </button>
      </div>
    </div>
  )
}
