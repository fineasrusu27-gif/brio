import QRCode from 'qrcode'
import { useMemo } from 'react'
import { createPortal } from 'react-dom'
import { WORKSHOP } from '../lib/api'
import { Sheet, useToast } from './ui'

export function Qr({ value, label }: { value: string; label: string }) {
  const { path, size } = useMemo(() => {
    const { modules } = QRCode.create(value, { errorCorrectionLevel: 'M' })
    let d = ''
    for (let y = 0; y < modules.size; y++)
      for (let x = 0; x < modules.size; x++) if (modules.get(y, x)) d += `M${x} ${y}h1v1h-1z`
    return { path: d, size: modules.size }
  }, [value])
  // 4 módulos de margen en blanco: lo que pide la norma para que cualquier cámara lo lea
  return (
    <svg className="qr" viewBox={`-4 -4 ${size + 8} ${size + 8}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect x="-4" y="-4" width={size + 8} height={size + 8} fill="#fff" />
      <path d={path} fill="#111314" />
    </svg>
  )
}

type Props = { title: string; url: string; caption: string; hint: string; onClose: () => void }

/** Muestra un QR para enseñarlo, compartirlo o imprimirlo. */
export function QrSheet({ title, url, caption, hint, onClose }: Props) {
  const toast = useToast()
  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: `${WORKSHOP}. ${title}`, url })
        return
      } catch (e) {
        if ((e as Error).name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      toast('Enlace copiado.')
    } catch {
      toast('No se ha podido copiar. El enlace está escrito debajo del QR.', true)
    }
  }
  return (
    <>
      <Sheet title={title} onClose={onClose}>
        <div className="qr-block">
          <Qr value={url} label={`Código QR: ${title}`} />
          <p className="qr-caption">{caption}</p>
          <p className="muted small">{hint}</p>
          <p className="qr-url">{url}</p>
        </div>
        <div className="actions">
          <button className="btn" onClick={() => window.print()}>Imprimir</button>
          <button className="btn btn-primary" onClick={share}>Compartir</button>
        </div>
      </Sheet>
      {createPortal(
        <div className="print-only">
          <p className="print-shop">{WORKSHOP}</p>
          <Qr value={url} label="" />
          <p className="print-caption">{caption}</p>
          <p>{hint}</p>
        </div>, document.body)}
    </>
  )
}
