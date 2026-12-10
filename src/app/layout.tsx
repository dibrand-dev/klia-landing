import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Inter, Instrument_Serif } from 'next/font/google'
// import Script from 'next/script' // usado solo por Zoho SalesIQ, deshabilitado más abajo
import { ClearInvalidSession } from '@/components/auth/ClearInvalidSession'
import { AnalyticsHead, AnalyticsBody } from '@/components/landing/AnalyticsScripts'
// import WhatsAppButton from '@/components/landing/WhatsAppButton' // oculto, ver más abajo
import './globals.css'

const geist = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist',
  weight: '100 900',
  display: 'swap',
})

const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.klia.com.ar'),
  title: 'Klia — Menos papeleo, más atención',
  description: 'La plataforma de gestión clínica y administrativa para profesionales y clínicas de salud en Argentina. Agenda, atenciones del día con IA, cobros por Mercado Pago e informes automáticos.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: 'Klia — Menos papeleo, más atención',
    description: 'La gestión de tu consultorio, simplificada.',
    url: 'https://www.klia.com.ar',
    siteName: 'Klia',
    locale: 'es_AR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} ${geistMono.variable} ${inter.variable} ${instrumentSerif.variable}`}>
      <head>
        <meta name="facebook-domain-verification" content="l0ovrhrfg02cqj3svtsy3kq06ka4a2" />
        <AnalyticsHead />
      </head>
      <body>
        <AnalyticsBody />
        <ClearInvalidSession />
        {children}
        {/* <WhatsAppButton /> */}
        {/* Zoho SalesIQ — deshabilitado para no convivir con el botón flotante de WhatsApp
        <Script
          id="zoho-salesiq-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: `window.$zoho=window.$zoho || {};$zoho.salesiq=$zoho.salesiq||{ready:function(){}}` }}
        />
        <Script
          id="zsiqscript"
          src="https://salesiq.zohopublic.com/widget?wc=siq195479a499f719dd02043e3c9eb1e5e6"
          strategy="afterInteractive"
        />
        */}
      </body>
    </html>
  )
}
