import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { CustomerForm } from '../../components/CustomerForm'
import { LoyaltyCard } from '../../components/LoyaltyCard'
import { QrSheet } from '../../components/Qr'
import { Icon, LoadError, Loading, Plate, Sheet, useToast } from '../../components/ui'
import { addStamp, AppError, cardUrl, deleteCustomer, getCustomer, getHistory, redeemReward, syncWallet, WORKSHOP, type Customer } from '../../lib/api'
import { isToday, PAID, parseCode, plural, showCode, showLog, showPlate, showTime, useLoad, useTitle } from '../../lib/util'

export default function CustomerPage() {
  const code = parseCode(useParams().id ?? '')
  const justCreated = Boolean((useLocation().state as { qr?: boolean } | null)?.qr)
  const [open, setOpen] = useState<'stamp' | 'redeem' | 'qr' | 'edit' | 'delete' | null>(justCreated ? 'qr' : null)
  const toast = useToast()
  const navigate = useNavigate()
  // El QR se abre solo al crear la tarjeta, no cada vez que se vuelve atrás
  useEffect(() => { if (justCreated) navigate('.', { replace: true, state: null }) }, [justCreated, navigate])
  const { data, error, reload } = useLoad(async () => {
    if (!code) return null
    const [customer, history] = await Promise.all([getCustomer(code), getHistory(code)])
    return customer && { customer, history: history ?? [] }
  }, code ?? '')
  useTitle(`${data?.customer.name ?? 'Client'}. ${WORKSHOP}`)

  // Cada cambio de la tarjeta (y cada vez que se abre la ficha) se lleva al Wallet
  const loaded = data?.customer
  const version = loaded && [loaded.code, loaded.cycle, loaded.stamps, loaded.name, loaded.plate].join('|')
  useEffect(() => {
    if (!version) return
    let live = true
    void syncWallet(version.split('|')[0]).then((ok) => {
      if (!ok && live) toast('Salvat, dar cardul din Wallet nu s-a actualizat. Redeschide fișa pentru a încerca din nou.', true)
    })
    return () => { live = false }
  }, [version, toast])

  if (data === undefined) return error ? <LoadError message={error} retry={reload} /> : <Loading />
  if (data === null) return <div className="empty"><h1>Nu există niciun client cu acest cod</h1><Link className="btn" to="/admin/clientes">Vezi clienții</Link></div>

  const { customer: c, history } = data
  const used = history.filter((h) => h.kind === 'redeem').length
  return (
    <>
      <div className="section-head person">
        <div><h1>{c.name}</h1>{c.plate && <Plate>{showPlate(c.plate)}</Plate>}</div>
        <button className="link" onClick={() => setOpen('edit')}>Editează</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <LoyaltyCard name={c.name} plate={c.plate} stamps={c.stamps} />
      <button className="btn btn-primary btn-big" onClick={() => setOpen(c.reward_pending ? 'redeem' : 'stamp')}>
        {c.reward_pending ? 'FOLOSEȘTE SCHIMBUL GRATUIT' : 'ADAUGĂ ȘTAMPILĂ'}
      </button>
      <button className="btn btn-big" onClick={() => setOpen('qr')}><Icon name="qr" />Arată codul QR</button>

      <dl className="facts">
        <div><dt>Schimburi de ulei efectuate</dt><dd>{c.total_changes}</dd></div>
        <div><dt>Ștampile adunate</dt><dd>{c.stamps} din {PAID}</dd></div>
        <div><dt>Recompensă</dt><dd>{c.reward_pending ? 'Schimb gratuit disponibil' : `${c.stamps === PAID - 1 ? 'Mai lipsește' : 'Mai lipsesc'} ${plural(PAID - c.stamps, 'ștampilă', 'ștampile')}`}</dd></div>
        <div><dt>Schimburi gratuite folosite</dt><dd>{used}</dd></div>
      </dl>

      <section>
        <h2>Istoricul vizitelor</h2>
        {history.length ? <ul className="rows">{history.map((h) => (
          <li key={h.id}>
            <span className="row-main"><span>{h.kind === 'stamp' ? 'Schimb de ulei' : 'Schimb de ulei gratuit'}</span><span className="muted small">{h.admin}</span></span>
            <time className="muted small" dateTime={h.at}>{showLog(h.at)}</time>
          </li>))}</ul>
          : <p className="muted">Nicio vizită deocamdată.</p>}
      </section>
      <button className="link danger" onClick={() => setOpen('delete')}>Șterge clientul</button>

      {open === 'delete' && <Delete c={c} onClose={() => setOpen(null)}
        onDone={() => { toast('Client șters.'); navigate('/admin/clientes', { replace: true }) }} />}
      {(open === 'stamp' || open === 'redeem') && (
        <Confirm kind={open} c={c} onClose={() => setOpen(null)}
          onDone={async () => {
            await reload()
            setOpen(null)
            toast(open === 'redeem' ? 'Schimbul gratuit a fost folosit. Începe un card nou.'
              : c.stamps + 1 === PAID ? 'Card complet. Schimb gratuit deblocat.' : `Ștampilă adăugată. Are ${c.stamps + 1} din ${PAID}.`)
          }}
          onStale={async (message) => { await reload(); setOpen(null); toast(message, true) }} />
      )}
      {open === 'edit' && <CustomerForm customer={c} onClose={() => setOpen(null)}
        onDone={async () => { await reload(); setOpen(null); toast('Modificările au fost salvate.') }} />}
      {open === 'qr' && <QrSheet title={c.name} url={cardUrl(c.code)} caption={showCode(c.code)}
        hint="Scanează-l cu camera telefonului pentru a salva cardul." onClose={() => setOpen(null)} />}
    </>
  )
}

function Delete({ c, onClose, onDone }: { c: Customer; onClose: () => void; onDone: () => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function remove() {
    setBusy(true)
    setError('')
    try {
      await deleteCustomer(c.code)
      onDone()
    } catch (e) {
      setError((e as Error).message)
      setBusy(false)
    }
  }
  return (
    <Sheet title="Ștergi clientul?" onClose={onClose} busy={busy}>
      <p><strong>{c.name}</strong> va fi șters definitiv, împreună cu ștampilele, istoricul și cardul din Wallet. Acțiunea nu poate fi anulată.</p>
      <p className="error" role="alert">{error}</p>
      <div className="actions">
        <button className="btn" onClick={onClose} disabled={busy} autoFocus>Anulează</button>
        <button className="btn btn-danger" onClick={remove} disabled={busy}>{busy ? 'Se șterge…' : 'Șterge'}</button>
      </div>
    </Sheet>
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
    <Sheet title={stamp ? 'Adaugi o ștampilă?' : 'Folosești schimbul gratuit?'} onClose={onClose} busy={busy}>
      <p>{stamp
        ? <><strong>{c.name}</strong> va trece de la {c.stamps} la {plural(c.stamps + 1, 'ștampilă', 'ștampile')}{c.stamps + 1 === PAID && ' și va avea un schimb de ulei gratuit'}.</>
        : <>Va fi marcat ca folosit, iar cardul clientului <strong>{c.name}</strong> va reveni la zero. Acțiunea nu poate fi anulată.</>}</p>
      {stamp && c.last_stamp_at && isToday(c.last_stamp_at) && (
        <p className="notice">Acest client a primit deja o ștampilă azi, la {showTime(c.last_stamp_at)}.</p>
      )}
      <p className="error" role="alert">{error}</p>
      <div className="actions">
        <button className="btn" onClick={onClose} disabled={busy}>Anulează</button>
        <button className="btn btn-primary" onClick={confirm} disabled={busy} autoFocus>{busy ? 'Se salvează…' : stamp ? 'Adaugă ștampila' : 'Folosește'}</button>
      </div>
    </Sheet>
  )
}
