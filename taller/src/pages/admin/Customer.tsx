import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { CustomerForm } from '../../components/CustomerForm'
import { LoyaltyCard } from '../../components/LoyaltyCard'
import { QrSheet } from '../../components/Qr'
import { Icon, LoadError, Loading, Plate, Sheet, useToast } from '../../components/ui'
import { addStamp, AppError, cardUrl, getCustomer, getHistory, redeemReward, syncWallet, WORKSHOP, type Customer } from '../../lib/api'
import { isToday, PAID, parseCode, plural, showCode, showLog, showPlate, showTime, useLoad, useTitle } from '../../lib/util'

export default function CustomerPage() {
  const code = parseCode(useParams().id ?? '')
  const justCreated = Boolean((useLocation().state as { qr?: boolean } | null)?.qr)
  const [open, setOpen] = useState<'stamp' | 'redeem' | 'qr' | 'edit' | null>(justCreated ? 'qr' : null)
  const toast = useToast()
  const navigate = useNavigate()
  // El QR se abre solo al crear la tarjeta, no cada vez que se vuelve atrás
  useEffect(() => { if (justCreated) navigate('.', { replace: true, state: null }) }, [justCreated, navigate])
  const { data, error, reload } = useLoad(async () => {
    if (!code) return null
    const [customer, history] = await Promise.all([getCustomer(code), getHistory(code)])
    return customer && { customer, history: history ?? [] }
  }, code ?? '')
  useTitle(`${data?.customer.name ?? 'Cliente'}. ${WORKSHOP}`)

  // Cada cambio de la tarjeta (y cada vez que se abre la ficha) se lleva al Wallet
  const loaded = data?.customer
  const version = loaded && [loaded.code, loaded.cycle, loaded.stamps, loaded.name, loaded.plate].join('|')
  useEffect(() => {
    if (!version) return
    let live = true
    void syncWallet(version.split('|')[0]).then((ok) => {
      if (!ok && live) toast('Guardado, pero la tarjeta del Wallet no se ha actualizado. Vuelve a abrir esta ficha para reintentarlo.', true)
    })
    return () => { live = false }
  }, [version, toast])

  if (data === undefined) return error ? <LoadError message={error} retry={reload} /> : <Loading />
  if (data === null) return <div className="empty"><h1>No hay ningún cliente con ese código</h1><Link className="btn" to="/admin/clientes">Ver clientes</Link></div>

  const { customer: c, history } = data
  const used = history.filter((h) => h.kind === 'redeem').length
  return (
    <>
      <div className="section-head person">
        <div><h1>{c.name}</h1>{c.plate && <Plate>{showPlate(c.plate)}</Plate>}</div>
        <button className="link" onClick={() => setOpen('edit')}>Editar</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <LoyaltyCard name={c.name} plate={c.plate} stamps={c.stamps} />
      <button className="btn btn-primary btn-big" onClick={() => setOpen(c.reward_pending ? 'redeem' : 'stamp')}>
        {c.reward_pending ? 'CANJEAR CAMBIO GRATIS' : 'AÑADIR SELLO'}
      </button>
      <button className="btn btn-big" onClick={() => setOpen('qr')}><Icon name="qr" />Ver código QR</button>

      <dl className="facts">
        <div><dt>Cambios de aceite realizados</dt><dd>{c.total_changes}</dd></div>
        <div><dt>Sellos acumulados</dt><dd>{c.stamps} de {PAID}</dd></div>
        <div><dt>Recompensa</dt><dd>{c.reward_pending ? 'Pendiente de canjear' : `${c.stamps === PAID - 1 ? 'Falta' : 'Faltan'} ${plural(PAID - c.stamps, 'sello', 'sellos')}`}</dd></div>
        <div><dt>Cambios gratis utilizados</dt><dd>{used}</dd></div>
      </dl>

      <section>
        <h2>Historial de visitas</h2>
        {history.length ? <ul className="rows">{history.map((h) => (
          <li key={h.id}>
            <span className="row-main"><span>{h.kind === 'stamp' ? 'Cambio de aceite' : 'Cambio de aceite gratis'}</span><span className="muted small">{h.admin}</span></span>
            <time className="muted small" dateTime={h.at}>{showLog(h.at)}</time>
          </li>))}</ul>
          : <p className="muted">Sin visitas todavía.</p>}
      </section>

      {(open === 'stamp' || open === 'redeem') && (
        <Confirm kind={open} c={c} onClose={() => setOpen(null)}
          onDone={async () => {
            await reload()
            setOpen(null)
            toast(open === 'redeem' ? 'Cambio gratis canjeado. Empieza una tarjeta nueva.'
              : c.stamps + 1 === PAID ? 'Tarjeta completa. Cambio gratis desbloqueado.' : `Sello añadido. Lleva ${c.stamps + 1} de ${PAID}.`)
          }}
          onStale={async (message) => { await reload(); setOpen(null); toast(message, true) }} />
      )}
      {open === 'edit' && <CustomerForm customer={c} onClose={() => setOpen(null)}
        onDone={async () => { await reload(); setOpen(null); toast('Cambios guardados.') }} />}
      {open === 'qr' && <QrSheet title={c.name} url={cardUrl(c.code)} caption={showCode(c.code)}
        hint="Escanéalo con la cámara del móvil para guardar la tarjeta." onClose={() => setOpen(null)} />}
    </>
  )
}

function Confirm({ kind, c, onClose, onDone, onStale }: {
  kind: 'stamp' | 'redeem'; c: Customer; onClose: () => void; onDone: () => Promise<void>; onStale: (message: string) => Promise<void>
}) {
  // Un identificador por confirmación: si la red falla y se reintenta, el servidor no lo cuenta dos veces
  const operation = useRef(crypto.randomUUID())
  const running = useRef(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const stamp = kind === 'stamp'
  async function confirm() {
    if (running.current) return
    running.current = true
    setBusy(true)
    setError('')
    try {
      await (stamp ? addStamp : redeemReward)(c, operation.current)
      await onDone()
    } catch (e) {
      if (e instanceof AppError && e.stale) return onStale(e.message)
      setError((e as Error).message)
      running.current = false
      setBusy(false)
    }
  }
  return (
    <Sheet title={stamp ? '¿Añadir un sello?' : '¿Canjear el cambio gratis?'} onClose={onClose} busy={busy}>
      <p>{stamp
        ? <><strong>{c.name}</strong> pasará de {c.stamps} a {plural(c.stamps + 1, 'sello', 'sellos')}{c.stamps + 1 === PAID && ' y tendrá un cambio de aceite gratis'}.</>
        : <>Se marcará como utilizado y la tarjeta de <strong>{c.name}</strong> volverá a cero. No se puede deshacer.</>}</p>
      {stamp && c.last_stamp_at && isToday(c.last_stamp_at) && (
        <p className="notice">Este cliente ya ha recibido un sello hoy a las {showTime(c.last_stamp_at)}.</p>
      )}
      <p className="error" role="alert">{error}</p>
      <div className="actions">
        <button className="btn" onClick={onClose} disabled={busy}>Cancelar</button>
        <button className="btn btn-primary" onClick={confirm} disabled={busy} autoFocus>{busy ? 'Guardando…' : stamp ? 'Añadir sello' : 'Canjear'}</button>
      </div>
    </Sheet>
  )
}
