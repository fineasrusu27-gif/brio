import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ActivityRow, CustomerRow } from '../../components/lists'
import { QrSheet } from '../../components/Qr'
import { Icon, LoadError, Loading } from '../../components/ui'
import { getDashboard, PUBLIC_URL, WORKSHOP } from '../../lib/api'
import { useLoad, useTitle } from '../../lib/util'

export default function Dashboard() {
  useTitle(`Panou. ${WORKSHOP}`)
  const { data, error, reload } = useLoad(getDashboard, 'dashboard')
  const [tab, setTab] = useState<'pending' | 'used'>('pending')
  const [qr, setQr] = useState(false)
  return (
    <>
      <h1 className="sr">Panou</h1>
      <Link className="btn btn-primary scan-btn" to="/admin/escanear"><Icon name="scan" size={26} />SCANEAZĂ CLIENTUL</Link>
      <button className="btn btn-big" onClick={() => setQr(true)}><Icon name="qr" />Arată codul QR pentru clienți noi</button>
      {!data ? (error ? <LoadError message={error} retry={reload} /> : <Loading />) : (
        <>
          <dl className="figures">
            <div><dt>Clienți</dt><dd>{data.customers}</dd></div>
            <div><dt>Ștampile luna aceasta</dt><dd>{data.stampsThisMonth}</dd></div>
            <div><dt>Gratuite disponibile</dt><dd>{data.pendingCount}</dd></div>
          </dl>
          <section>
            <div className="section-head">
              <h2>Recompense</h2>
              <div className="segmented" role="group" aria-label="Filtrează recompensele">
                <button aria-pressed={tab === 'pending'} onClick={() => setTab('pending')}>Disponibile</button>
                <button aria-pressed={tab === 'used'} onClick={() => setTab('used')}>Folosite</button>
              </div>
            </div>
            {tab === 'pending'
              ? data.pending.length ? <ul className="rows">{data.pending.map((c) => <CustomerRow key={c.id} c={c} />)}</ul>
                : <p className="muted">Niciun client nu are un schimb gratuit de folosit.</p>
              : data.used.length ? <ul className="rows">{data.used.map((a) => <ActivityRow key={a.id} a={a} showKind={false} />)}</ul>
                : <p className="muted">Încă nu a fost folosit niciun schimb gratuit.</p>}
          </section>
          <section>
            <h2>Activitate recentă</h2>
            {data.recent.length ? <ul className="rows">{data.recent.map((a) => <ActivityRow key={a.id} a={a} />)}</ul>
              : <p className="muted">Ștampilele și schimburile gratuite vor apărea aici.</p>}
          </section>
        </>
      )}
      {qr && <QrSheet title="Card nou" url={`${PUBLIC_URL}/`} caption="Al patrulea schimb de ulei este gratuit"
        hint="Scanează-l cu camera și salvează cardul în telefon." onClose={() => setQr(false)} />}
    </>
  )
}
