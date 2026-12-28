import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Icon } from '../../components/ui'
import { supabase, WORKSHOP } from '../../lib/api'
import { useTitle } from '../../lib/util'

export default function Login() {
  useTitle(`Iniciar sesión. ${WORKSHOP}`)
  const navigate = useNavigate()
  const state = useLocation().state as { from?: string; denied?: boolean } | null
  const target = state?.from ?? '/admin/dashboard'
  const [error, setError] = useState(state?.denied ? 'Esta cuenta no tiene acceso al panel del taller.' : '')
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
      err.code === 'invalid_credentials' ? 'El correo o la contraseña no son correctos.'
        : err.status === 429 ? 'Demasiados intentos. Espera unos minutos.'
          : err.code === 'email_not_confirmed' ? 'El correo de esta cuenta está sin confirmar en Supabase.'
            : 'No se ha podido iniciar sesión. Comprueba la conexión.')
  }

  return (
    <main className="narrow home">
      <p className="wordmark"><Link to="/">{WORKSHOP}</Link></p>
      <form className="home-main login" onSubmit={submit}>
        <h1>Panel del taller</h1>
        <div className="field"><label htmlFor="email">Correo</label>
          <input id="email" name="email" type="email" autoComplete="username" required /></div>
        <div className="field"><label htmlFor="password">Contraseña</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required /></div>
        <p className="error" role="alert">{error}</p>
        <button className="btn btn-primary btn-big" disabled={busy}>{busy ? 'Entrando…' : 'Iniciar sesión'}</button>
      </form>
      <footer><Link to="/"><Icon name="back" size={16} /> Volver a la tarjeta</Link></footer>
    </main>
  )
}
