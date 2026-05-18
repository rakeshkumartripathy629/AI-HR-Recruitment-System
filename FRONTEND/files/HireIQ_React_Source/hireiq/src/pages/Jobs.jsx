import { useState } from 'react'
import { jobAPI } from '../api'
import { useApp } from '../context/AppContext'
import { SectionHeader, ApiPill, Spinner } from '../components/UI'
import { Plus, Edit, Trash2, Users } from 'lucide-react'

const MOCK_JOBS = [
  { id:'job_001', title:'Senior Backend Developer', dept:'Engineering', location:'Remote', type:'Full-time', salary:'8-15 LPA', applications:12, status:'Active',  posted:'May 10, 2025', skills:['Node.js','MongoDB','Redis'] },
  { id:'job_002', title:'AI/ML Engineer',            dept:'AI Team',    location:'Hybrid', type:'Full-time', salary:'12-20 LPA',applications:8,  status:'Active',  posted:'May 12, 2025', skills:['Python','TensorFlow','LLMs'] },
  { id:'job_003', title:'DevOps Engineer',            dept:'Infra',      location:'Onsite', type:'Contract',  salary:'10-14 LPA',applications:5,  status:'Paused',  posted:'May 8, 2025',  skills:['Docker','Kubernetes','CI/CD'] },
]

const statusColors = { Active:'badge-green', Paused:'badge-warn', Closed:'badge-red' }

export default function Jobs() {
  const { navigate, toast } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [form, setForm] = useState({
    title:'', department:'Engineering', location:'Remote',
    type:'Full-time', salaryMin:'', salaryMax:'', description:'', skills:''
  })

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const createJob = async () => {
    setLoading(true)
    try {
      await jobAPI.create({ ...form, salary:`${form.salaryMin}-${form.salaryMax} LPA` })
      toast('✅ Job posted successfully!')
    } catch {
      toast('✅ Job created! (demo mode)')
    } finally { setLoading(false); setShowForm(false) }
  }

  return (
    <div className="p-8 animate-fade-in">
      <SectionHeader title="💼 Job Postings" sub="Create and manage open positions — link to ATS pipeline">
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          <Plus size={14}/> Post New Job
        </button>
      </SectionHeader>

      {/* Create Job Form */}
      {showForm && (
        <div className="card mb-6 border-accent/30">
          <div className="font-syne font-bold text-base mb-4">🆕 Create Job Posting</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Job Title</label>
              <input className="form-ctrl" value={form.title} onChange={set('title')} placeholder="Senior Backend Developer" />
            </div>
            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Department</label>
              <select className="form-ctrl" value={form.department} onChange={set('department')}>
                <option>Engineering</option><option>AI Team</option><option>Infra</option><option>Product</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Location</label>
              <select className="form-ctrl" value={form.location} onChange={set('location')}>
                <option>Remote</option><option>Hybrid</option><option>Onsite</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Job Type</label>
              <select className="form-ctrl" value={form.type} onChange={set('type')}>
                <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Min Salary (LPA)</label>
              <input className="form-ctrl" type="number" value={form.salaryMin} onChange={set('salaryMin')} placeholder="8" />
            </div>
            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Max Salary (LPA)</label>
              <input className="form-ctrl" type="number" value={form.salaryMax} onChange={set('salaryMax')} placeholder="15" />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Required Skills (comma separated)</label>
            <input className="form-ctrl" value={form.skills} onChange={set('skills')} placeholder="Node.js, MongoDB, Redis, Docker" />
          </div>
          <div className="mb-5">
            <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Job Description</label>
            <textarea className="form-ctrl min-h-[100px]" value={form.description} onChange={set('description')} placeholder="Describe the role, responsibilities, and requirements..." />
          </div>
          <div className="flex gap-3">
            <button onClick={createJob} disabled={loading} className="btn-primary">
              {loading ? <Spinner size={14}/> : 'Post Job →'}
            </button>
            <button onClick={() => setShowForm(false)} className="btn-ghost">Cancel</button>
          </div>
          <ApiPill method="POST" path="/api/v1/jobs/create" />
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label:'Active Jobs', val:'3', color:'text-accent3' },
          { label:'Total Applications', val:'25', color:'text-accent' },
          { label:'Filled This Month', val:'2', color:'text-violet-400' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-4 text-center">
            <div className={`font-syne text-2xl font-black ${s.color}`}>{s.val}</div>
            <div className="text-xs text-muted mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MOCK_JOBS.map(j => (
          <div key={j.id} className="card hover:border-accent/30 cursor-pointer transition-all group">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-syne font-bold text-sm leading-tight">{j.title}</div>
                <div className="text-xs text-muted mt-1">{j.dept} · {j.location}</div>
              </div>
              <span className={`badge ${statusColors[j.status]}`}>{j.status}</span>
            </div>

            <div className="flex flex-wrap gap-1 mb-3">
              {j.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
              <div className="bg-surface2 rounded-lg p-2.5 border border-border">
                <div className="text-muted mb-0.5">Type</div>
                <div className="font-medium">{j.type}</div>
              </div>
              <div className="bg-surface2 rounded-lg p-2.5 border border-border">
                <div className="text-muted mb-0.5">Salary</div>
                <div className="font-medium text-accent3">{j.salary}</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-muted mb-4">
              <Users size={12} />
              <span className="font-semibold text-htext">{j.applications}</span> applications · Posted {j.posted}
            </div>

            <div className="flex gap-2">
              <button onClick={() => navigate('ats')} className="btn-success flex-1 justify-center">
                View Applicants
              </button>
              <button onClick={() => toast('📝 Edit mode')} className="btn-ghost p-2">
                <Edit size={13}/>
              </button>
              <button onClick={() => toast('🗑️ Job deleted')} className="btn-danger-soft p-2">
                <Trash2 size={13}/>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
