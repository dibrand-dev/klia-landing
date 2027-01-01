'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'

export default function DemoTracking() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-demo-cta]'))
    const cleanups = links.map((link) => {
      const handler = () => {
        track('demo_click', { cta_location: link.dataset.ctaLocation ?? 'unknown' })
        if (typeof window.fbq === 'function') window.fbq('track', 'Contact')
      }
      link.addEventListener('click', handler)
      return () => link.removeEventListener('click', handler)
    })
    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  return null
}
