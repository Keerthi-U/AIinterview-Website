import { createContext, useCallback, useContext, useState } from 'react'

const ToastContext = createContext(null)

let idCounter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const toast = useCallback((message, type = 'success') => {
    const id = ++idCounter
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => remove(id), 3500)
  }, [remove])

  const icons = {
    success: 'lucide:check-circle-2',
    error: 'lucide:x-circle',
    info: 'lucide:info',
  }
  const colors = {
    success: 'bg-emerald-dark text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-blue-600 text-white',
  }

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed top-24 right-6 z-[200] flex flex-col gap-3">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`${colors[t.type]} px-5 py-3.5 rounded-xl shadow-lg flex items-center gap-3 text-sm font-medium font-poppins min-w-[280px] animate-slide-up`}
          >
            <iconify-icon icon={icons[t.type]} class="text-lg flex-shrink-0" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx.toast
}
