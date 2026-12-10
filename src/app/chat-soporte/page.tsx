'use client'

import { useEffect, useRef } from 'react'

const PARENT_ORIGIN = 'https://app.klia.com.ar'
const ZOHO_WIDGET_SRC = 'https://salesiq.zohopublic.com/widget?wc=siq195479a499f719dd02043e3c9eb1e5e6'

interface ChatContexto {
  nombre?: string
  email?: string
  seccion?: string
}

interface ZohoSalesIq {
  ready: (cb: () => void) => void
  visitor: {
    name: (v: string) => void
    email: (v: string) => void
    info: (v: Record<string, string>) => void
    customaction: (v: string) => void
  }
  floatwindow: {
    open: (cb: () => void) => void
    close: (cb: () => void) => void
  }
}

interface WindowWithZoho extends Window {
  $zoho?: { salesiq?: Partial<ZohoSalesIq> }
}

export default function ChatSoportePage() {
  const contextoRef = useRef<ChatContexto>({})
  const readyRef = useRef(false)

  useEffect(() => {
    // Fondo transparente para embeberse dentro de la UI de la app, no una página blanca
    document.documentElement.style.background = 'transparent'
    document.body.style.background = 'transparent'

    const w = window as WindowWithZoho

    function aplicarContexto() {
      const salesiq = w.$zoho?.salesiq
      if (!salesiq?.visitor || !readyRef.current) return
      const { nombre, email, seccion } = contextoRef.current
      if (nombre) salesiq.visitor.name(nombre)
      if (email) salesiq.visitor.email(email)
      if (seccion) {
        salesiq.visitor.info({ seccion })
        salesiq.visitor.customaction(`Sección: ${seccion}`)
      }
    }

    function handleMessage(event: MessageEvent) {
      if (event.origin !== PARENT_ORIGIN) return
      const data = event.data
      if (!data || data.type !== 'klia-chat-context') return
      contextoRef.current = { nombre: data.nombre, email: data.email, seccion: data.seccion }
      aplicarContexto()
    }
    window.addEventListener('message', handleMessage)

    w.$zoho = w.$zoho || {}
    w.$zoho.salesiq = w.$zoho.salesiq || { ready: function () {} }
    w.$zoho.salesiq.ready?.(function () {
      readyRef.current = true
      aplicarContexto()
      const floatwindow = w.$zoho?.salesiq?.floatwindow
      floatwindow?.open(function () {
        window.parent.postMessage({ type: 'klia-chat', open: true }, PARENT_ORIGIN)
      })
      floatwindow?.close(function () {
        window.parent.postMessage({ type: 'klia-chat', open: false }, PARENT_ORIGIN)
      })
      window.parent.postMessage({ type: 'klia-chat-ready' }, PARENT_ORIGIN)
    })

    const script = document.createElement('script')
    script.id = 'zsiqscript'
    script.src = ZOHO_WIDGET_SRC
    script.async = true
    document.body.appendChild(script)

    return () => {
      window.removeEventListener('message', handleMessage)
      script.remove()
    }
  }, [])

  return null
}
