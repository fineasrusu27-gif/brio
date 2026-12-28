import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CustomerForm } from '../../components/CustomerForm'
import { CustomerRow } from '../../components/lists'
import { Icon, LoadError, Loading, useToast } from '../../components/ui'
import { searchCustomers, WORKSHOP, type Customer } from '../../lib/api'
import { useLoad, useTitle } from '../../lib/util'

const PAGE = 50

export default function Customers() {
  useTitle(`Clientes. ${WORKSHOP}`)
  const navigate = useNavigate()
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const [text, setText] = useState(query)
  const [adding, setAdding] = useState(false)
  const { data, error, reload } = useLoad(() => searchCustomers(query), query)
  const [more, setMore] = useState<{ query: string; rows: Customer[]; end: boolean }>({ query, rows: [], end: false })

  useEffect(() => {
    const t = setTimeout(() => setParams(text.trim() ? { q: text.trim() } : {}, { replace: true }), 200)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  const extra = more.query === query ? more : { query, rows: [], end: false }
  const rows = data ? [...data, ...extra.rows] : []
  const canLoad = data?.length === PAGE && !extra.end

  async function loadMore() {
    try {
      const next = await searchCustomers(query, rows.length)
      setMore({ query, rows: [...extra.rows, ...next], end: next.length < PAGE })
    } catch (e) { toast((e as Error).message, true) }
  }

  return (
    <>
      <div className="section-head">
        <h1>Clientes</h1>
        <button className="btn" onClick={() => setAdding(true)}><Icon name="plus" />Nuevo cliente</button>
      </div>
      <input type="search" className="search" aria-label="Buscar por nombre o matrícula" placeholder="Buscar por nombre o matrícula"
        value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" />
      {!data ? (error ? <LoadError message={error} retry={reload} /> : <Loading />)
        : rows.length ? <ul className="rows">{rows.map((c) => <CustomerRow key={c.id} c={c} />)}</ul>
          : <p className="muted">{query ? `Ningún cliente coincide con «${query}».` : 'Todavía no hay clientes. Crea la primera tarjeta con «Nuevo cliente».'}</p>}
      {canLoad && <button className="btn" onClick={loadMore}>Ver más</button>}
      {adding && <CustomerForm onClose={() => setAdding(false)} onDone={(code) => {
        toast('Tarjeta creada.')
        navigate(`/admin/clientes/${code}`, { state: { qr: true } })
      }} />}
    </>
  )
}
