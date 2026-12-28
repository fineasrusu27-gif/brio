import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Icon } from '../../components/ui'
import { supabase, WORKSHOP } from '../../lib/api'
import { useTitle } from '../../lib/util'

export default function Login() {
  useTitle(`Conectare. ${WORKSHOP}`)
  const navigate = useNavigate()
  const state = useLocation().state as { from?: string; denied?: boolean } | null
  const target = state?.from ?? '/admin/dashboard'
  const [error, setError] = useState(state?.denied ? 'Acest cont nu are acces la panoul service-ului.' : '')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => { if (data.session) navigate(target, { replace: true }) })
  }, [navigate, target])

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    const { error: err } = await supabase.auth.signInWithPassword({
      email: String(form.get('email')).trim(), password: String(form.get('password')),
    })
    if (!err) return navigate(target, { replace: true })
    setBusy(false)
    setError(
      err.code === 'invalid_credentials' ? 'E-mailul sau parola nu sunt corecte.'
        : err.status === 429 ? 'Prea multe încercări. Așteaptă câteva minute.'
          : err.code === 'email_not_confirmed' ? 'E-mailul acestui cont nu este confirmat în Supabase.'
            : 'Conectarea nu a reușit. Verifică conexiunea.')
  }

  return (
    <main className="narrow home">
      <p className="wordmark"><Link to="/">{WORKSHOP}</Link></p>
      <form className="home-main login" onSubmit={submit}>
        <h1>Panoul service-ului</h1>
        <div className="field"><label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="username" required /></div>
        <div className="field"><label htmlFor="password">Parolă</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required /></div>
        <p className="error" role="alert">{error}</p>
        <button className="btn btn-primary btn-big" disabled={busy}>{busy ? 'Se conectează…' : 'Conectare'}</button>
      </form>
      <footer><Link to="/"><Icon name="back" size={16} /> Înapoi la card</Link></footer>
    </main>
  )
}
