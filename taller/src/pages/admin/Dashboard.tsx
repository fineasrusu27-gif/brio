import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ActivityRow, CustomerRow } from '../../components/lists'
import { QrSheet } from '../../components/Qr'
import { Icon, LoadError, Loading } from '../../components/ui'
import { getDashboard, PUBLIC_URL, WORKSHOP } from '../../lib/api'
import { useLoad, useTitle } from '../../lib/util'

export default function Dashboard() {
  useTitle(`Panel. ${WORKSHOP}`)
  const { data, error, reload } = useLoad(getDashboard, 'dashboard')
  const [tab, setTab] = useState<'pending' | 'used'>('pending')
  const [qr, setQr] = useState(false)
  return (
    <>
      <h1 className="sr">Panel</h1>
      <Link className="btn btn-primary scan-btn" to="/admin/escanear"><Icon name="scan" size={26} />ESCANEAR CLIENTE</Link>
      {!data ? (error ? <LoadError message={error} retry={reload} /> : <Loading />) : (
        <>
          <dl className="figures">
            <div><dt>Clientes</dt><dd>{data.customers}</dd></div>
            <div><dt>Sellos este mes</dt><dd>{data.stampsThisMonth}</dd></div>
            <div><dt>Gratis pendientes</dt><dd>{data.pendingCount}</dd></div>
          </dl>
          <section>
            <div className="section-head">
              <h2>Recompensas</h2>
              <div className="segmented" role="group" aria-label="Filtrar recompensas">
                <button aria-pressed={tab === 'pending'} onClick={() => setTab('pending')}>Pendientes</button>
                <button aria-pressed={tab === 'used'} onClick={() => setTab('used')}>Utilizadas</button>
              </div>
            </div>
            {tab === 'pending'
              ? data.pending.length ? <ul className="rows">{data.pending.map((c) => <CustomerRow key={c.id} c={c} />)}</ul>
                : <p className="muted">Ningún cliente tiene un cambio gratis por canjear.</p>
              : data.used.length ? <ul className="rows">{data.used.map((a) => <ActivityRow key={a.id} a={a} showKind={false} />)}</ul>
                : <p className="muted">Todavía no se ha canjeado ningún cambio gratis.</p>}
          </section>
          <section>
            <h2>Última actividad</h2>
            {data.recent.length ? <ul className="rows">{data.recent.map((a) => <ActivityRow key={a.id} a={a} />)}</ul>
              : <p className="muted">Los sellos y canjes aparecerán aquí.</p>}
          </section>
          <button className="btn" onClick={() => setQr(true)}><Icon name="qr" />QR para el mostrador</button>
        </>
      )}
      {qr && <QrSheet title="QR para el mostrador" url={`${PUBLIC_URL}/`} caption="Tu cuarto cambio de aceite es gratis"
        hint="Escanéalo con la cámara y guarda tu tarjeta en el móvil." onClose={() => setQr(false)} />}
    </>
  )
}
