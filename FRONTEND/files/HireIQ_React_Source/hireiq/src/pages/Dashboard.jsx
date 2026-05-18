import { useApp } from '../context/AppContext'
import { StatCard, ProgressBar, SectionHeader, QueueItem, LiveBadge } from '../components/UI'

const TOP_CANDIDATES = [
  { name:'Rakesh Kumar', email:'rakesh@gmail.com', skills:['Node.js','Redis'], ats:91, interview:'82/100', rec:'Recommended', recC:'badge-green', intC:'badge-green' },
  { name:'Priya Sharma',  email:'priya@gmail.com', skills:['MongoDB','AI'],    ats:84, interview:'76/100', rec:'Good',        recC:'badge-blue',  intC:'badge-blue' },
  { name:'Arjun Singh',   email:'arjun@gmail.com', skills:['Docker','Node.js'],ats:63, interview:'60/100', rec:'Review',      recC:'badge-warn',  intC:'badge-warn' },
]

export default function Dashboard() {
  const { navigate } = useApp()
  return (
    <div className="p-8 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
        <StatCard icon="📄" num="48" label="Total Resumes"   change="12 this week" changeUp color="blue"   onClick={() => navigate('resumes')} />
        <StatCard icon="🎯" num="31" label="ATS Evaluated"   change="8 today"      changeUp color="purple" onClick={() => navigate('ats')} />
        <StatCard icon="🤖" num="14" label="AI Interviews"   change="3 live"       changeUp color="green"  onClick={() => navigate('interviews')} />
        <StatCard icon="✅" num="6"  label="Hired"           change="2 this month" changeUp color="red"    onClick={() => navigate('pipeline')} />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* ATS Distribution */}
        <div className="card">
          <SectionHeader title="📊 ATS Score Distribution" />
          <div className="flex flex-col gap-4">
            {[
              { label:'90–100 (Excellent)', val:70, count:'8 candidates',  color:'fill-green' },
              { label:'75–89 (Good)',       val:55, count:'15 candidates', color:'fill-blue' },
              { label:'50–74 (Average)',    val:40, count:'20 candidates', color:'fill-warn' },
              { label:'Below 50 (Weak)',    val:15, count:'5 candidates',  color:'fill-danger' },
            ].map(r => (
              <div key={r.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-htext/80">{r.label}</span>
                  <span className="font-semibold text-muted">{r.count}</span>
                </div>
                <ProgressBar value={r.val} color={r.color} />
              </div>
            ))}
          </div>
        </div>

        {/* Queue Status */}
        <div className="card">
          <SectionHeader title="⚡ Queue Status">
            <LiveBadge />
          </SectionHeader>
          <QueueItem status="processing" title="resume-processing"   sub="3 jobs active"  badge="Running" badgeClass="badge-warn" />
          <QueueItem status="done"       title="embedding-processing" sub="All done"        badge="Done"    badgeClass="badge-green" />
          <QueueItem status="processing" title="ats-processing"      sub="2 in queue"     badge="Running" badgeClass="badge-warn" />
          <QueueItem status="pending"    title="email-processing"    sub="5 pending"      badge="Pending" badgeClass="badge-muted" />
          <button onClick={() => navigate('queue')} className="btn-ghost btn-sm mt-4">
            View All Queues →
          </button>
        </div>
      </div>

      {/* New modules quick access */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        {[
          { id:'jobs',      icon:'💼', title:'Job Postings',    sub:'3 active openings',  bc:'from-accent/20 to-accent/5',   btn:'Manage Jobs' },
          { id:'pipeline',  icon:'🏗️', title:'Hiring Pipeline', sub:'12 candidates active',bc:'from-accent2/20 to-accent2/5',btn:'View Pipeline' },
          { id:'analytics', icon:'📊', title:'Analytics',       sub:'Reports ready',       bc:'from-accent3/20 to-accent3/5',btn:'View Reports' },
        ].map(m => (
          <div key={m.id} className={`card bg-gradient-to-br ${m.bc} cursor-pointer`} onClick={() => navigate(m.id)}>
            <div className="text-2xl mb-2">{m.icon}</div>
            <div className="font-syne font-bold text-sm mb-1">{m.title}</div>
            <div className="text-xs text-muted mb-3">{m.sub}</div>
            <button className="btn-ghost btn-sm">{m.btn} →</button>
          </div>
        ))}
      </div>

      {/* Top Candidates */}
      <div className="card">
        <SectionHeader title="🏆 Top Candidates This Week" sub="AI-ranked by ATS + interview score">
          <button onClick={() => navigate('rag')} className="btn-ghost btn-sm">View via RAG →</button>
        </SectionHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                {['Candidate','Skills','ATS Score','Interview','Recommendation','Action'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[11px] uppercase tracking-wide text-muted border-b border-border font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TOP_CANDIDATES.map(c => (
                <tr key={c.name} className="cursor-pointer hover:bg-white/[0.02] transition-colors"
                  onClick={() => navigate('ats')}>
                  <td className="px-4 py-3">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-muted">{c.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    {c.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-bold ${c.ats >= 80 ? 'text-accent3' : c.ats >= 60 ? 'text-warn' : 'text-danger'}`}>{c.ats}</span>
                  </td>
                  <td className="px-4 py-3"><span className={`badge ${c.intC}`}>{c.interview}</span></td>
                  <td className="px-4 py-3"><span className={`badge ${c.recC}`}>{c.rec}</span></td>
                  <td className="px-4 py-3">
                    <button className="btn-success" onClick={e => { e.stopPropagation(); navigate('interviews') }}>
                      Interview →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
