import { useRef, useState, type FormEvent } from 'react'
import { createCustomer, updateCustomer, type Customer } from '../lib/api'
import { Sheet } from './ui'

/** Alta (sin `customer`) o edición. */
export function CustomerForm({ customer, onClose, onDone }: { customer?: Customer; onClose: () => void; onDone: (code: string) => void }) {
  const operation = useRef(crypto.randomUUID())
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const form = new FormData(e.currentTarget)
    const name = String(form.get('name')).trim()
    const plate = String(form.get('plate'))
    if (!name) return setError('Scrie numele clientului.')
    setBusy(true)
    setError('')
    try {
      if (customer) {
        await updateCustomer(customer.code, name, plate)
        onDone(customer.code)
      } else onDone(await createCustomer(name, plate, operation.current))
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }
  return (
    <Sheet title={customer ? 'Editează clientul' : 'Client nou'} onClose={onClose} busy={busy}>
      <form onSubmit={submit} noValidate>
        <div className="field"><label htmlFor="c-name">Nume</label>
          <input id="c-name" name="name" defaultValue={customer?.name} autoComplete="off" maxLength={80} autoFocus /></div>
        <div className="field"><label htmlFor="c-plate">Număr de înmatriculare <span className="muted">(opțional)</span></label>
          <input id="c-plate" name="plate" defaultValue={customer?.plate ?? ''} autoComplete="off" autoCapitalize="characters" maxLength={16} /></div>
        <p className="error" role="alert">{error}</p>
        <button className="btn btn-primary btn-big" disabled={busy}>{busy ? 'Se salvează…' : customer ? 'Salvează modificările' : 'Creează cardul'}</button>
      </form>
    </Sheet>
  )
}
