import { useApp } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Topbar  from './components/Topbar'
import Toasts  from './components/Toasts'
import Landing      from './pages/Landing'
import Auth         from './pages/Auth'
import Dashboard    from './pages/Dashboard'
import Resumes      from './pages/Resumes'
import ATS          from './pages/ATS'
import Interviews   from './pages/Interviews'
import RAG          from './pages/RAG'
import Jobs         from './pages/Jobs'
import Pipeline     from './pages/Pipeline'
import Analytics    from './pages/Analytics'
import Notifications from './pages/Notifications'
import { Embeddings, Organization, QueueMonitor } from './pages/OtherPages'

const PAGES = {
  landing:       <Landing />,
  auth:          <Auth />,
  dashboard:     <Dashboard />,
  resumes:       <Resumes />,
  ats:           <ATS />,
  interviews:    <Interviews />,
  rag:           <RAG />,
  embeddings:    <Embeddings />,
  jobs:          <Jobs />,
  pipeline:      <Pipeline />,
  analytics:     <Analytics />,
  notifications: <Notifications />,
  organization:  <Organization />,
  queue:         <QueueMonitor />,
}

export default function App() {
  const { page } = useApp()
  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:ml-60">
        <Topbar />
        <main className="flex-1">
          {PAGES[page] || PAGES.landing}
        </main>
      </div>
      <Toasts />
    </div>
  )
}
