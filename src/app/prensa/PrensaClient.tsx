'use client'

import { useEffect, useState } from 'react'
import { track } from '@/lib/analytics'
import { ArrowRight } from '@/components/ui/Icons'

const BASE_URL = 'https://app.klia.com.ar/registro'

export function PrensaCta({ source, className, children }: {
  source: string
  className: string
  children: React.ReactNode
}) {
  const [href, setHref] = useState(BASE_URL)

  useEffect(() => {
    const qs = window.location.search
    if (qs) setHref(`${BASE_URL}${qs}`)
  }, [])

  return (
    <a
      href={href}
      className={className}
      onClick={() => track('cta_click', { cta_source: 'landing_prensa', cta_location: source })}
    >
      {children} <ArrowRight size={16} />
    </a>
  )
}

export function DescargaLink({ href, asset, className, children }: {
  href: string
  asset: string
  className: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      download
      className={className}
      onClick={() => track('press_download', { asset })}
    >
      {children}
    </a>
  )
}

export function MailPrensa({ className, location, children }: {
  className: string
  location: string
  children: React.ReactNode
}) {
  return (
    <a
      href="mailto:hola@klia.com.ar?subject=Prensa%20Klia"
      className={className}
      onClick={() => track('press_contact_click', { location })}
    >
      {children}
    </a>
  )
}

export function CopiarTexto({ texto, id }: { texto: string; id: string }) {
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      track('press_copy_text', { text_id: id })
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <button type="button" className="pr-copy" onClick={copiar}>
      {copiado ? 'Copiado' : 'Copiar texto'}
    </button>
  )
}
