import QrScanner from 'qr-scanner'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CodeForm } from '../../components/CodeForm'
import { getCustomer, WORKSHOP } from '../../lib/api'
import { parseCode, useTitle } from '../../lib/util'

export default function Scan() {
  useTitle(`Escanear. ${WORKSHOP}`)
  const navigate = useNavigate()
  const video = useRef<HTMLVideoElement>(null)
  const [camera, setCamera] = useState<'starting' | 'on' | 'off'>('starting')
  const [reason, setReason] = useState('')
  const [message, setMessage] = useState('')

  async function open(code: string): Promise<string | void> {
    try {
      if (!(await getCustomer(code))) return 'No hay ningún cliente con ese código.'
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
      const problem = code ? await openRef.current(code) : 'Este QR no es de una tarjeta del taller.'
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
        setReason(!window.isSecureContext ? 'La cámara solo funciona si la web se abre con https.'
          : denied ? 'La cámara está bloqueada. Permítela en los ajustes del navegador o escribe el código.'
            : 'No se ha podido abrir la cámara. Escribe el código de la tarjeta.')
      })
    return () => { live = false; scanner.destroy() }
  }, [])

  return (
    <div className="scan">
      <h1>Escanear cliente</h1>
      <div className={`viewfinder viewfinder-${camera}`}>
        <video ref={video} muted playsInline aria-label="Imagen de la cámara" />
        {camera === 'on' && <span className="frame" aria-hidden="true" />}
        {camera !== 'on' && <p role="status">{camera === 'starting' ? 'Abriendo la cámara…' : reason}</p>}
      </div>
      <p className="scan-hint" role="status">{message || (camera === 'on' ? 'Apunta al QR de la tarjeta del cliente.' : '')}</p>
      <CodeForm button="Abrir ficha" onCode={open} />
    </div>
  )
}
