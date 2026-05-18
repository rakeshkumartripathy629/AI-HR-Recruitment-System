import { createContext, useContext, useState, useCallback } from 'react'

const AppCtx = createContext(null)

export function AppProvider({ children }) {
  const [page,    setPage]   = useState('landing')
  const [toasts,  setToasts] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigate = useCallback((p) => {
    setPage(p)
    setSidebarOpen(false)
    window.scrollTo(0,0)
  }, [])

  const toast = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(t => [...t, { id, msg, type }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500)
  }, [])

  return <AppCtx.Provider value={{ page, navigate, toasts, toast, sidebarOpen, setSidebarOpen }}>
    {children}
  </AppCtx.Provider>
}

export const useApp = () => useContext(AppCtx)
