import { WORKSHOP } from '../lib/api'
import { plural, showPlate } from '../lib/util'

const LABELS = ['Cambio de aceite', 'Cambio de aceite', 'Cambio de aceite', 'Cambio de aceite gratis']

export function LoyaltyCard({ name, plate, stamps }: { name: string; plate: string | null; stamps: number }) {
  const full = stamps >= 4
  const left = 4 - stamps
  return (
    <section className={full ? 'card card-full' : 'card'} aria-label="Tarjeta de fidelización">
      <div className="card-top">
        <span className="card-shop">{WORKSHOP}</span>
        <span className="card-who">{name}{plate && <> · {showPlate(plate)}</>}</span>
      </div>
      <p className="card-status">
        {full
          ? '¡ENHORABUENA! TU PRÓXIMO CAMBIO DE ACEITE ES GRATIS.'
          : <>{left === 1 ? 'Te falta' : 'Te faltan'} {plural(left, 'cambio', 'cambios')} para conseguir el gratis.</>}
      </p>
      <ol className="slots">
        {LABELS.map((label, i) => {
          const done = i < stamps
          return (
            <li key={i} className={done ? 'slot slot-done' : 'slot'}>
              <span className="slot-mark" aria-hidden="true">
                {done
                  ? <svg viewBox="0 0 20 20"><path d="M10 3.500c2.900 3.500 4.900 5.900 4.900 8.500a4.900 4.900 0 0 1-9.800 0c0-2.600 2-5 4.900-8.500Z" fill="currentColor" /></svg>
                  : i + 1}
              </span>
              <span className="slot-label">{label}</span>
              <span className="sr">{done ? 'Completado' : 'Pendiente'}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
