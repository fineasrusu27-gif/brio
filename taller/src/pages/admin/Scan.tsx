import QrScanner from 'qr-scanner'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CodeForm } from '../../components/CodeForm'
import { getCustomer, WORKSHOP } from '../../lib/api'
import { parseCode, useTitle } from '../../lib/util'

export default function Scan() {
  useTitle(`Scanează. ${WORKSHOP}`)
  const navigate = useNavigate()
  const video = useRef<HTMLVideoElement>(null)
  const [camera, setCamera] = useState<'starting' | 'on' | 'off'>('starting')
  const [reason, setReason] = useState('')
  const [message, setMessage] = useState('')

  async function open(code: string): Promise<string | void> {
    try {
      if (!(await getCustomer(code))) return 'Nu există niciun client cu acest cod.'
      navigate(`/admin/clientes/${code}`, { replace: true })
    } catch (e) { return (e as Error).message }
  }
  const openRef = useRef(open)
  openRef.current = open

  useEffect(() => {
    let live = true
    let busy = false
    let last = { text: '', at: 0 }
    const scanner = new QrScanner(video.current!, async ({ data: text }) => {
      // Un QR rechazado no se vuelve a consultar en cada fotograma
      if (!live || busy || (text === last.text && Date.now() - last.at < 3000)) return
      busy = true
      const code = parseCode(text)
      const problem = code ? await openRef.current(code) : 'Acest cod QR nu aparține unui card al service-ului.'
      if (problem) {
        last = { text, at: Date.now() }
        if (live) setMessage(problem)
      } else navigator.vibrate?.(40)
      busy = false
    }, { preferredCamera: 'environment', returnDetailedScanResult: true, onDecodeError: () => {} })
    scanner.start().then(
      () => { if (live) setCamera('on') },
      async () => {
        if (!live) return
        const denied = await navigator.permissions?.query({ name: 'camera' as PermissionName }).then((p) => p.state === 'denied', () => false)
        if (!live) return
        setCamera('off')
        setReason(!window.isSecureContext ? 'Camera funcționează doar dacă site-ul este deschis cu https.'
          : denied ? 'Camera este blocată. Permite accesul din setările browserului sau scrie codul.'
            : 'Camera nu a putut fi deschisă. Scrie codul cardului.')
      })
    return () => { live = false; scanner.destroy() }
  }, [])

  return (
    <div className="scan">
      <h1>Scanează clientul</h1>
      <div className={`viewfinder viewfinder-${camera}`}>
        <video ref={video} muted playsInline aria-label="Imaginea camerei" />
        {camera === 'on' && <span className="frame" aria-hidden="true" />}
        {camera !== 'on' && <p role="status">{camera === 'starting' ? 'Se deschide camera…' : reason}</p>}
      </div>
      <p className="scan-hint" role="status">{message || (camera === 'on' ? 'Îndreaptă camera spre codul QR al clientului.' : '')}</p>
      <CodeForm button="Deschide fișa" onCode={open} />
    </div>
  )
}
