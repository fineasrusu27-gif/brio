import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Icon, LoadError, Loading } from '../../components/ui'
import { supabase, WORKSHOP } from '../../lib/api'

const LINKS = [
  { to: '/admin/dashboard', icon: 'home', label: 'Inicio' },
  { to: '/admin/escanear', icon: 'scan', label: 'Escanear' },
  { to: '/admin/clientes', icon: 'people', label: 'Clientes' },
] as const

/** Comprueba la cuenta para decidir qué se enseña. La protección real está en la base de datos. */
export default function AdminLayout() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [state, setState] = useState<'checking' | 'ok' | 'error'>('checking')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let live = true
    async function check() {
      const { data } = await supabase.auth.getSession()
      if (!live) return
      if (!data.session) return navigate('/admin', { replace: true, state: { from: pathname } })
      const { data: admin, error } = await supabase.from('admins').select('active').eq('user_id', data.session.user.id).maybeSingle()
      if (!live) return
      if (error) return setState('error')
      if (!admin?.active) {
        live = false // que el aviso de «sesión cerrada» no pise el motivo
        await supabase.auth.signOut({ scope: 'local' })
        return navigate('/admin', { replace: true, state: { denied: true } })
      }
      setState('ok')
    }
    setState('checking')
    void check()
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT' && live) navigate('/admin', { replace: true })
    })
    return () => { live = false; sub.subscription.unsubscribe() }
    // Solo al entrar en el panel, no en cada cambio de página
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt])

  if (state === 'checking') return <Loading />
  if (state === 'error') return <main className="narrow"><LoadError message="No se ha podido comprobar la cuenta. Revisa la conexión." retry={() => setAttempt((n) => n + 1)} /></main>
  return (
    <div className="admin">
      <header className="topbar">
        <NavLink to="/admin/dashboard" className="wordmark">{WORKSHOP}</NavLink>
        <nav aria-label="Panel">
          {LINKS.map((l) => <NavLink key={l.to} to={l.to}><Icon name={l.icon} /><span>{l.label}</span></NavLink>)}
        </nav>
        <button className="link" onClick={() => supabase.auth.signOut({ scope: 'local' })}>Salir</button>
      </header>
      <main className="page"><Outlet /></main>
    </div>
  )
}
