import { Link, useNavigate } from 'react-router-dom'
import { CodeForm } from '../components/CodeForm'
import { Icon } from '../components/ui'
import { getCard, WORKSHOP } from '../lib/api'
import { useTitle } from '../lib/util'
import { savedCard } from './ClientCard'

export default function Home() {
  useTitle(`${WORKSHOP}. Tarjeta de cambios de aceite`)
  const navigate = useNavigate()
  const saved = savedCard.get()
  return (
    <main className="narrow home">
      <p className="wordmark">{WORKSHOP}</p>
      <div className="home-main">
        <h1>Cuatro cambios de aceite y el próximo es gratis.</h1>
        <p className="lead">Tu tarjeta de sellos, siempre en el móvil.</p>
        {saved && <Link className="btn btn-primary btn-big" to={`/cliente/${saved}`}>Ver mi tarjeta</Link>}
        <CodeForm button={saved ? 'Abrir' : 'Ver tarjeta'} onCode={async (code) => {
          try {
            if (!(await getCard(code))) return 'No hay ninguna tarjeta con ese código.'
            navigate(`/cliente/${code}`)
          } catch (e) { return (e as Error).message }
        }} />
        <p className="muted small">¿Aún no tienes tarjeta? Pídela en el mostrador: te enseñarán un QR y se abrirá en tu móvil.</p>
      </div>
      <footer><Link to="/admin">Acceso del taller <Icon name="right" size={16} /></Link></footer>
    </main>
  )
}
