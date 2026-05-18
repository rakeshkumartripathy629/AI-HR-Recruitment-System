import { useApp } from '../context/AppContext'
import { CheckCircle, AlertCircle, Info } from 'lucide-react'

const icons = {
  success: <CheckCircle size={15} className="text-accent3" />,
  error:   <AlertCircle size={15} className="text-danger" />,
  info:    <Info size={15} className="text-accent" />,
}
const borders = { success: 'border-accent3/40', error: 'border-danger/40', info: 'border-accent/40' }

export default function Toasts() {
  const { toasts } = useApp()
  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-2">
      {toasts.map(t => (
        <div key={t.id}
          className={`flex items-center gap-2.5 bg-surface border ${borders[t.type] || borders.success} rounded-xl px-4 py-3 text-sm shadow-2xl animate-slide-up`}
        >
          {icons[t.type] || icons.success}
          {t.msg}
        </div>
      ))}
    </div>
  )
}
