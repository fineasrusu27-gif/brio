import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/ui'
import { joinProgram, WORKSHOP } from '../lib/api'
import { useTitle } from '../lib/util'
import { savedCard } from './ClientCard'

// Navegación completa, no del router: el servidor lleva desde aquí al Wallet
const openCard = (code: string) => location.assign(`/cliente/${code}`)

export default function Home() {
  useTitle(`${WORKSHOP}. Card pentru schimburi de ulei`)
  const saved = savedCard.get()
  return (
    <main className="narrow home">
      <p className="wordmark">{WORKSHOP}</p>
      <div className="home-main">
        <h1>Trei schimburi de ulei, iar al patrulea este gratuit.</h1>
        {saved
          ? <a className="btn btn-primary btn-big" href={`/cliente/${saved}`}>Vezi cardul meu</a>
          : <Join />}
      </div>
      <footer><Link to="/admin">Acces service <Icon name="right" size={16} /></Link></footer>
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
    if (!String(form.get('name')).trim()) return setError('Scrie numele tău.')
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
      <div className="field"><label htmlFor="j-name">Nume</label>
        <input id="j-name" name="name" autoComplete="given-name" maxLength={80} /></div>
      <div className="field"><label htmlFor="j-plate">Număr de înmatriculare <span className="muted">(opțional)</span></label>
        <input id="j-plate" name="plate" autoComplete="off" autoCapitalize="characters" maxLength={16} /></div>
      <p className="error" role="alert">{error}</p>
      <button className="btn btn-primary btn-big" disabled={busy}>{busy ? 'Se creează cardul…' : 'Adaugă cardul în Wallet'}</button>
      <p className="muted small">Service-ul folosește aceste date doar pentru a-ți recunoaște cardul.</p>
    </form>
  )
}
