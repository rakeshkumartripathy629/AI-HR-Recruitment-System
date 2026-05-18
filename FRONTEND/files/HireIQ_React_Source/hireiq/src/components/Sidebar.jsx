import { useApp } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'
import {
  Home, LayoutDashboard, FileText, CheckSquare, MessageSquare,
  Search, Database, Building2, Activity, Lock, Briefcase,
  Users, BarChart3, Bell, X
} from 'lucide-react'

const NAV = [
  {
    label: 'Overview',
    items: [
      { id: 'landing',   icon: Home,          label: 'Home' },
      { id: 'dashboard', icon: LayoutDashboard,label: 'Dashboard' },
    ]
  },
  {
    label: 'Modules',
    items: [
      { id: 'resumes',    icon: FileText,      label: 'Resumes',       badge: '12' },
      { id: 'ats',        icon: CheckSquare,   label: 'ATS Evaluation' },
      { id: 'interviews', icon: MessageSquare, label: 'AI Interviews',  badge: '3' },
      { id: 'rag',        icon: Search,        label: 'RAG Search' },
      { id: 'embeddings', icon: Database,      label: 'Embeddings' },
    ]
  },
  {
    label: 'New Modules',
    items: [
      { id: 'jobs',       icon: Briefcase,     label: 'Job Postings',  badge: 'New', badgeColor: 'bg-accent3' },
      { id: 'pipeline',   icon: Users,         label: 'Hiring Pipeline',badge: 'New', badgeColor: 'bg-accent3' },
      { id: 'analytics',  icon: BarChart3,     label: 'Analytics',     badge: 'New', badgeColor: 'bg-accent3' },
      { id: 'notifications',icon: Bell,        label: 'Notifications',  dot: true },
    ]
  },
  {
    label: 'Management',
    items: [
      { id: 'organization', icon: Building2, label: 'Organization' },
      { id: 'queue',        icon: Activity,  label: 'Queue Monitor', dot: true },
      { id: 'auth',         icon: Lock,      label: 'Auth' },
    ]
  }
]

export default function Sidebar() {
  const { page, navigate, sidebarOpen, setSidebarOpen } = useApp()
  const { user, logout } = useAuth()

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`
        fixed top-0 left-0 w-60 h-screen bg-surface border-r border-border flex flex-col z-50
        transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="px-6 py-7 border-b border-border flex items-center justify-between">
          <div>
            <div className="font-syne text-xl font-black tracking-tight bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
              HireIQ
            </div>
            <div className="text-[10px] text-muted mt-0.5 tracking-[1.5px] uppercase">AI Recruitment</div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-muted hover:text-htext p-1">
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          {NAV.map(section => (
            <div key={section.label} className="mb-6">
              <div className="text-[10px] text-muted uppercase tracking-[1.8px] px-3 mb-2">
                {section.label}
              </div>
              {section.items.map(item => {
                const Icon = item.icon
                const active = page === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`nav-item w-full text-left ${active ? 'nav-item-active' : ''}`}
                  >
                    <Icon size={16} className="flex-shrink-0" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold text-white ${item.badgeColor || 'bg-accent2'}`}>
                        {item.badge}
                      </span>
                    )}
                    {item.dot && (
                      <span className="w-2 h-2 rounded-full bg-accent ml-auto" />
                    )}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        {/* User area */}
        <div
          className="px-4 py-4 border-t border-border flex items-center gap-3 cursor-pointer hover:bg-surface2 transition-colors"
          onClick={() => navigate('auth')}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-accent2 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
            {user?.name?.[0]?.toUpperCase() || 'R'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">{user?.name || 'Rakesh'}</div>
            <div className="text-xs text-muted">{user?.role || 'Admin'}</div>
          </div>
        </div>
      </aside>
    </>
  )
}
