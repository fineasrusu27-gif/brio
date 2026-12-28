import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LoyaltyCard } from '../components/LoyaltyCard'
import { Qr } from '../components/Qr'
import { LoadError, Loading } from '../components/ui'
import { cardUrl, getCard, supabase, WORKSHOP } from '../lib/api'
import { PAID, parseCode, showCode, showDate, useLoad, useTitle } from '../lib/util'

const KEY = 'mi-tarjeta'
export const savedCard = {
  get: () => { try { return parseCode(localStorage.getItem(KEY) ?? '') } catch { return null } },
  set: (code: string) => { try { localStorage.setItem(KEY, code) } catch { /* navegación privada */ } },
}

const REFRESH_MS = 5000

export default function ClientCard() {
  const code = parseCode(useParams().id ?? '')
  const { data: card, error, reload } = useLoad(async () => (code ? getCard(code) : null), code ?? '')
  useTitle(`Mi tarjeta. ${WORKSHOP}`)

  // La tarjeta se actualiza sola mientras está en pantalla
  useEffect(() => {
    const tick = () => { if (document.visibilityState === 'visible') void reload() }
    const t = setInterval(tick, REFRESH_MS)
    document.addEventListener('visibilitychange', tick)
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', tick) }
  }, [reload])

  // Se recuerda en el móvil del cliente, no en el del taller cuando consulta una tarjeta
  const found = card?.code
  useEffect(() => {
    if (found) void supabase.auth.getSession().then(({ data }) => { if (!data.session) savedCard.set(found) })
  }, [found])

  if (card === undefined) return <main className="narrow">{error ? <LoadError message={error} retry={reload} /> : <Loading />}</main>
  if (card === null) {
    return (
      <main className="narrow center">
        <h1>No encontramos esta tarjeta</h1>
        <p className="muted">Revisa el enlace o pide en el taller que te enseñen tu QR.</p>
        <Link className="btn" to="/">Introducir el código</Link>
      </main>
    )
  }
  return (
    <main className="narrow client">
      <h1 className="sr">Tarjeta de {card.name}</h1>
      <LoyaltyCard name={card.name} plate={card.plate} stamps={card.stamps} />
      {error && <p className="error" role="alert">{error}</p>}
      <section className="client-qr">
        <Qr value={cardUrl(card.code)} label="Tu código QR personal" />
        <p>{card.stamps >= PAID ? 'Enseña este código para canjear tu cambio gratis.' : 'Enseña este código en el taller para recibir tu sello.'}</p>
        <p className="code">{showCode(card.code)}</p>
      </section>
      <section>
        <h2>Historial</h2>
        {card.history.length === 0
          ? <p className="muted">Aquí verás cada cambio de aceite que hagas.</p>
          : <ul className="rows">{card.history.map((h, i) => (
              <li key={i}><span>{h.kind === 'stamp' ? 'Cambio de aceite' : 'Cambio de aceite gratis'}</span><time dateTime={h.at}>{showDate(h.at)}</time></li>
            ))}</ul>}
      </section>
    </main>
  )
}
