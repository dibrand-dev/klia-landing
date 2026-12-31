'use client'

import { track } from '@/lib/analytics'

const DEMO_URL = 'https://calendar.app.google/wPQSGPbnAfU1UtCLA'

export default function DemoCta({ location, className, style }: {
  location: string
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <a
      href={DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={style}
      onClick={() => track('demo_click', { cta_location: location })}
    >
      Agendar una demo
    </a>
  )
}
