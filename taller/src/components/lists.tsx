import { Link } from 'react-router-dom'
import type { Activity, Customer } from '../lib/api'
import { PAID, showPlate, showWhen } from '../lib/util'
import { Icon, Plate } from './ui'

export function CustomerRow({ c }: { c: Customer }) {
  return (
    <li>
      <Link className="row-link" to={`/admin/clientes/${c.code}`}>
        <span className="row-main"><span className="row-name">{c.name}</span>{c.plate && <Plate>{showPlate(c.plate)}</Plate>}</span>
        {c.reward_pending
          ? <span className="tag">Gratuit disponibil</span>
          : <span className="dots" role="img" aria-label={`${c.stamps} din ${PAID} ștampile`}>{[0, 1, 2].map((i) => <i key={i} className={i < c.stamps ? 'on' : ''} />)}</span>}
        <Icon name="right" size={16} />
      </Link>
    </li>
  )
}

export function ActivityRow({ a, showKind = true }: { a: Activity; showKind?: boolean }) {
  return (
    <li>
      <Link className="row-link" to={`/admin/clientes/${a.code}`}>
        <span className="row-main"><span className="row-name">{a.customer}</span>
          <span className="muted small">{showKind && (a.kind === 'stamp' ? 'Ștampilă · ' : 'Schimb gratuit · ')}{a.admin}</span></span>
        <time className="muted small" dateTime={a.at}>{showWhen(a.at)}</time>
        <Icon name="right" size={16} />
      </Link>
    </li>
  )
}
