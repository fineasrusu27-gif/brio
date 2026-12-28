import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react'

// ── Iconos (trazo fino, 20 px) ──
const PATHS = {
  drop: 'M10 2.500c3.300 4 5.500 6.700 5.500 9.700a5.500 5.500 0 0 1-11 0c0-3 2.200-5.700 5.500-9.700Z',
  scan: 'M3 7V4.500A1.500 1.500 0 0 1 4.500 3H7M13 3h2.500A1.500 1.500 0 0 1 17 4.500V7M17 13v2.500a1.500 1.500 0 0 1-1.500 1.500H13M7 17H4.500A1.500 1.500 0 0 1 3 15.500V13M6 10h8',
  home: 'M3.500 9 10 3.500 16.500 9v6.500a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V9Z',
  people: 'M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 16.500c.6-2.500 3-4 6-4s5.400 1.500 6 4',
  qr: 'M3.500 3.500h5v5h-5zM11.500 3.500h5v5h-5zM3.500 11.500h5v5h-5zM11.500 11.500h2v2h-2zM16.500 11.500v2M16.500 16.500h-5M14.500 14.500h2',
  close: 'M5 5l10 10M15 5 5 15',
  right: 'M8 5l5 5-5 5',
  back: 'M12 5l-5 5 5 5',
  plus: 'M10 4v12M4 10h12',
}
export function Icon({ name, size = 20 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name]} /></svg>
  )
}

export const Plate = ({ children }: { children: string }) => <span className="plate">{children}</span>

export const Loading = () => <p className="loading" role="status">Se încarcă…</p>

export function LoadError({ message, retry }: { message: string; retry: () => void }) {
  return (
    <div className="empty" role="alert">
      <p>{message}</p>
      <button className="btn" onClick={retry}>Încearcă din nou</button>
    </div>
  )
}

// ── Hoja modal: sube desde abajo en el móvil, centrada en pantallas grandes ──
export function Sheet({ title, onClose, busy = false, children }: { title: string; onClose: () => void; busy?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const d = ref.current!
    if (!d.open) d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog ref={ref} className="sheet" aria-labelledby={id}
      onCancel={(e) => { e.preventDefault(); if (!busy) onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget && !busy) onClose() }}>
      <div className="sheet-body">
        <header>
          <h2 id={id}>{title}</h2>
          <button className="icon-btn" aria-label="Închide" onClick={onClose} disabled={busy}><Icon name="close" /></button>
        </header>
        {children}
      </div>
    </dialog>
  )
}

// ── Avisos ──
type Toast = { id: number; text: string; error: boolean }
const ToastContext = createContext<(text: string, error?: boolean) => void>(() => {})
export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null)
  const show = useCallback((text: string, error = false) => setToast({ id: Date.now() + Math.random(), text, error }), [])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), toast.error ? 7000 : 4000)
    return () => clearTimeout(t)
  }, [toast])
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toast && <div key={toast.id} className={toast.error ? 'toast toast-error' : 'toast'}>{toast.text}</div>}
      </div>
    </ToastContext.Provider>
  )
}
