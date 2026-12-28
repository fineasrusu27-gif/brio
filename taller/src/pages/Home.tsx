import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CodeForm } from '../components/CodeForm'
import { Icon } from '../components/ui'
import { getCard, joinProgram, WORKSHOP } from '../lib/api'
import { useTitle } from '../lib/util'
import { savedCard } from './ClientCard'

// Navegación completa, no del router: el servidor lleva desde aquí al Wallet
const openCard = (code: string) => location.assign(`/cliente/${code}`)

export default function Home() {
  useTitle(`${WORKSHOP}. Tarjeta de cambios de aceite`)
  const saved = savedCard.get()
  return (
    <main className="narrow home">
      <p className="wordmark">{WORKSHOP}</p>
      <div className="home-main">
        <h1>Tres cambios de aceite y el cuarto es gratis.</h1>
        {saved
          ? <a className="btn btn-primary btn-big" href={`/cliente/${saved}`}>Ver mi tarjeta</a>
          : <Join />}
        <details className="have">
          <summary>{saved ? 'Abrir otra tarjeta' : 'Ya tengo tarjeta'}</summary>
          <CodeForm button="Abrir" onCode={async (code) => {
            try {
              if (!(await getCard(code))) return 'No hay ninguna tarjeta con ese código.'
              openCard(code)
            } catch (e) { return (e as Error).message }
          }} />
        </details>
      </div>
      <footer><Link to="/admin">Acceso del taller <Icon name="right" size={16} /></Link></footer>
    </main>
  )
}

function Join() {
  const operation = useRef(crypto.randomUUID())
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      const code = await joinProgram(String(form.get('name')), String(form.get('plate')), operation.current)
      savedCard.set(code)
      openCard(code)
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }
  return (
    <form className="join" onSubmit={submit} noValidate>
      <div className="field"><label htmlFor="j-name">Nombre <span className="muted">(opcional)</span></label>
        <input id="j-name" name="name" autoComplete="given-name" maxLength={80} /></div>
      <div className="field"><label htmlFor="j-plate">Matrícula <span className="muted">(opcional)</span></label>
        <input id="j-plate" name="plate" autoComplete="off" autoCapitalize="characters" maxLength={16} /></div>
      <p className="error" role="alert">{error}</p>
      <button className="btn btn-primary btn-big" disabled={busy}>{busy ? 'Creando tu tarjeta…' : 'Añadir mi tarjeta al Wallet'}</button>
      <p className="muted small">El taller solo usa estos datos para reconocer tu tarjeta.</p>
    </form>
  )
}
