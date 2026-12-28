import { WORKSHOP } from '../lib/api'
import { PAID, plural, showPlate } from '../lib/util'

const LABELS = ['Schimb de ulei', 'Schimb de ulei', 'Schimb de ulei', 'Schimb de ulei gratuit']

export function LoyaltyCard({ name, plate, stamps }: { name: string; plate: string | null; stamps: number }) {
  const full = stamps >= PAID
  const left = PAID - stamps
  return (
    <section className={full ? 'card card-full' : 'card'} aria-label="Card de fidelitate">
      <div className="card-top">
        <span className="card-shop">{WORKSHOP}</span>
        <span className="card-who">{name}{plate && <> · {showPlate(plate)}</>}</span>
      </div>
      <p className="card-status">
        {full
          ? 'FELICITĂRI! URMĂTORUL TĂU SCHIMB DE ULEI ESTE GRATUIT.'
          : <>Mai ai {plural(left, 'schimb', 'schimburi')} până la cel gratuit.</>}
      </p>
      <ol className="slots">
        {LABELS.map((label, i) => {
          const done = i < stamps
          const free = i === PAID
          return (
            <li key={i} className={`slot${done ? ' slot-done' : ''}${free ? ' slot-free' : ''}`}>
              <span className="slot-mark" aria-hidden="true">
                {i + 1}
              </span>
              <span className="slot-label">{label}</span>
              <span className="sr">{done ? 'Finalizat' : free && full ? 'Disponibil' : 'În așteptare'}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
