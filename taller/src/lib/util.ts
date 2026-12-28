import { useCallback, useEffect, useRef, useState } from 'react'

/** Cambios pagados antes del gratis. La regla la aplica la base de datos (add_stamp); aquí solo se muestra. */
export const PAID = 3

const CODE = /^[A-HJ-NP-Z2-9]{8}$/

/** Acepta lo que lee la cámara (enlace completo) o lo que se escribe a mano (con o sin guion). */
export function parseCode(raw: string): string | null {
  const text = raw.trim()
  const fromUrl = text.match(/\/cliente\/([^/?#]+)/)
  const code = (fromUrl ? fromUrl[1] : text).replace(/[\s-]/g, '').toUpperCase()
  return CODE.test(code) ? code : null
}
export const showCode = (code: string) => `${code.slice(0, 4)}-${code.slice(4)}`

/** Matrícula rumana (B 123 ABC, CJ 12 ABC) o española (1234 ABC). Cualquier otra se muestra tal cual. */
export const showPlate = (p: string) => p.replace(/^([A-Z]{1,2})(\d{2,3})([A-Z]{3})$/, '$1 $2 $3').replace(/^(\d{4})([A-Z]{3})$/, '$1 $2')

const dateFmt = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' })
const shortFmt = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'short' })
const logFmt = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'short', year: 'numeric' })
const timeFmt = new Intl.DateTimeFormat('ro-RO', { hour: '2-digit', minute: '2-digit' })
export const isToday = (iso: string) => new Date(iso).toDateString() === new Date().toDateString()
export const showDate = (iso: string) => dateFmt.format(new Date(iso))
export const showTime = (iso: string) => timeFmt.format(new Date(iso))
export const showLog = (iso: string) => `${logFmt.format(new Date(iso))}, ${showTime(iso)}`
export const showWhen = (iso: string) => (isToday(iso) ? `Azi, ${showTime(iso)}` : shortFmt.format(new Date(iso)))

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export function useTitle(title: string) {
  useEffect(() => { document.title = title }, [title])
}

/** Carga datos y descarta respuestas que llegan tarde. Al recargar conserva lo ya mostrado. */
export function useLoad<T>(load: () => Promise<T>, key: string) {
  const [state, setState] = useState<{ key: string; data?: T; error?: string }>({ key })
  const fn = useRef(load)
  fn.current = load
  const turn = useRef(0)
  const reload = useCallback(async () => {
    const mine = ++turn.current
    try {
      const data = await fn.current()
      if (mine === turn.current) setState({ key, data })
    } catch (e) {
      if (mine === turn.current) setState((s) => ({ key, data: s.key === key ? s.data : undefined, error: (e as Error).message }))
    }
  }, [key])
  useEffect(() => {
    void reload()
    return () => { turn.current++ }
  }, [reload])
  const current = state.key === key ? state : { data: undefined, error: undefined }
  return { data: current.data, error: current.error, reload }
}
