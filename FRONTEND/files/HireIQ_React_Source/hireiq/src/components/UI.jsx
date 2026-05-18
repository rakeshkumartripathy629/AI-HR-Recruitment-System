// ── Score Ring ─────────────────────────────────────────
export function ScoreRing({ score, size = 80, color = '#10b981' }) {
  const r = (size / 2) - 8
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1e2d42" strokeWidth={6} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color}
          strokeWidth={6} strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center font-syne font-black text-base"
        style={{ color }}>
        {score}
      </div>
    </div>
  )
}

// ── Stat Card ──────────────────────────────────────────
const glowMap = { blue: '#00d4ff', purple: '#7c3aed', green: '#10b981', red: '#f43f5e' }
const bgMap   = { blue: 'bg-accent/10', purple: 'bg-accent2/10', green: 'bg-accent3/10', red: 'bg-danger/10' }
const textMap = { blue: 'text-accent', purple: 'text-violet-400', green: 'text-accent3', red: 'text-accent3' }

export function StatCard({ icon, num, label, change, changeUp, color = 'blue', onClick }) {
  return (
    <div className="stat-card cursor-pointer hover:border-border/80 transition-all" onClick={onClick}
      style={{ '--glow': glowMap[color] }}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 text-lg ${bgMap[color]}`}>
        {icon}
      </div>
      <div className={`font-syne text-3xl font-black leading-none mb-1 ${textMap[color]}`}>{num}</div>
      <div className="text-xs text-muted">{label}</div>
      {change && (
        <div className={`text-xs mt-2 ${changeUp ? 'text-accent3' : 'text-danger'}`}>
          {changeUp ? '↑' : '↓'} {change}
        </div>
      )}
    </div>
  )
}

// ── Progress Bar ───────────────────────────────────────
export function ProgressBar({ value, color = 'fill-blue', className = '' }) {
  const fills = {
    'fill-blue':   'bg-gradient-to-r from-accent to-[#4facfe]',
    'fill-green':  'bg-gradient-to-r from-accent3 to-emerald-400',
    'fill-purple': 'bg-gradient-to-r from-accent2 to-violet-400',
    'fill-warn':   'bg-gradient-to-r from-warn to-amber-400',
    'fill-danger': 'bg-danger',
  }
  return (
    <div className={`progress-bar ${className}`}>
      <div className={`progress-fill ${fills[color] || fills['fill-blue']}`} style={{ width: `${value}%` }} />
    </div>
  )
}

// ── Section Header ─────────────────────────────────────
export function SectionHeader({ title, sub, children }) {
  return (
    <div className="flex items-start justify-between mb-5">
      <div>
        <h2 className="font-syne text-[17px] font-bold">{title}</h2>
        {sub && <p className="text-sm text-muted mt-0.5">{sub}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  )
}

// ── Queue Item ─────────────────────────────────────────
export function QueueItem({ status, title, sub, badge, badgeClass }) {
  const dot = status === 'processing' ? 'queue-dot-processing' :
              status === 'done'       ? 'queue-dot-done'       : 'queue-dot-pending'
  return (
    <div className="flex items-center gap-3.5 py-3.5 border-b border-border/50 last:border-0">
      <span className={dot} />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{title}</div>
        <div className="text-xs text-muted mt-0.5">{sub}</div>
      </div>
      <span className={`badge ${badgeClass}`}>{badge}</span>
    </div>
  )
}

// ── Skill Tags ─────────────────────────────────────────
export function SkillTags({ skills = [], missing = [] }) {
  return (
    <div className="flex flex-wrap">
      {skills.map(s  => <span key={s} className="skill-tag">{s}</span>)}
      {missing.map(s => <span key={s} className="skill-tag-miss">{s}</span>)}
    </div>
  )
}

// ── Live Badge ─────────────────────────────────────────
export function LiveBadge() {
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-accent3/10 border border-accent3/20 rounded-full text-xs text-accent3">
      <span className="live-dot" /> Live
    </div>
  )
}

// ── Empty State ────────────────────────────────────────
export function EmptyState({ icon, title, sub }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-4xl mb-3">{icon}</div>
      <div className="font-syne font-bold text-base mb-1">{title}</div>
      <div className="text-sm text-muted">{sub}</div>
    </div>
  )
}

// ── API Endpoint pill ──────────────────────────────────
export function ApiPill({ method = 'POST', path }) {
  const colors = { POST:'bg-accent/10 text-accent border-accent/25', GET:'bg-accent3/10 text-accent3 border-accent3/25', DELETE:'bg-danger/10 text-danger border-danger/25' }
  return (
    <div className="flex items-center gap-2 mt-2">
      <span className={`text-[10px] px-1.5 py-0.5 rounded border font-bold ${colors[method]}`}>{method}</span>
      <code className="text-[11px] text-muted">{path}</code>
    </div>
  )
}

// ── Loading Spinner ────────────────────────────────────
export function Spinner({ size = 20 }) {
  return (
    <svg className="animate-spin text-accent" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeLinecap="round" />
    </svg>
  )
}

// ── Table wrapper ──────────────────────────────────────
export function Table({ headers, children, empty }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {headers.map(h => (
              <th key={h} className="text-left px-4 py-3 text-[11px] uppercase tracking-wide text-muted border-b border-border font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {children}
        </tbody>
      </table>
      {empty}
    </div>
  )
}
