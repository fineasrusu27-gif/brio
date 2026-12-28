import { useId, useState, type FormEvent } from 'react'
import { parseCode } from '../lib/util'

/** `onCode` devuelve un mensaje de error si el código no lleva a ningún sitio. */
export function CodeForm({ button, onCode }: { button: string; onCode: (code: string) => Promise<string | void> }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const id = useId()
  async function submit(e: FormEvent) {
    e.preventDefault()
    if (busy) return
    const code = parseCode(value)
    if (!code) return setError('Codul are 8 litere și cifre, de exemplu ABCD-2345.')
    setBusy(true)
    setError((await onCode(code)) || '')
    setBusy(false)
  }
  return (
    <form className="code-form" onSubmit={submit} noValidate>
      <label htmlFor={id}>Codul cardului</label>
      <div className="inline">
        <input id={id} className="code-input" value={value} placeholder="ABCD-2345" autoComplete="off" autoCapitalize="characters"
          spellCheck={false} aria-invalid={!!error} aria-describedby={`${id}-e`}
          onChange={(e) => { setValue(e.target.value); setError('') }} />
        <button className="btn" disabled={busy}>{button}</button>
      </div>
      <p id={`${id}-e`} className="error" role="alert">{error}</p>
    </form>
  )
}
