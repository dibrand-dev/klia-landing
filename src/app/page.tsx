export const dynamic = 'force-dynamic'

import type { Metadata } from 'next'
import { getPlanes } from '@/lib/planes'
import { getTestimonios } from '@/lib/testimonios'
import Nav from '@/components/landing/Nav'
import Hero from '@/components/landing/Hero'
import Stats from '@/components/landing/Stats'
import Products from '@/components/landing/Products'
import Benefits from '@/components/landing/Benefits'
import Cases from '@/components/landing/Cases'
import Testimonials from '@/components/landing/Testimonials'
import FAQ from '@/components/landing/FAQ'
import CTAFinal from '@/components/landing/CTAFinal'
import Footer from '@/components/landing/Footer'
import RevealObserver from '@/components/landing/RevealObserver'

export const metadata: Metadata = {
  title: 'Klia — Software de gestión para profesionales de salud en Argentina',
  description: 'Plataforma SaaS para profesionales de la salud en Argentina. Agenda, historia clínica digital, cobros con Mercado Pago, recordatorios por WhatsApp y correo e IA. 21 días gratis.',
  alternates: { canonical: 'https://www.klia.com.ar' },
  openGraph: {
    title: 'Klia — Software de gestión para profesionales de salud en Argentina',
    description: 'La plataforma de gestión para profesionales de la salud en Argentina.',
    locale: 'es_AR',
    type: 'website',
    url: 'https://www.klia.com.ar',
  },
}

export default async function HomePage() {
  const [planes, testimonios] = await Promise.all([getPlanes(), getTestimonios()])
  const offers = planes
    ? planes.map(p => ({
        '@type': 'Offer',
        name: `Plan ${p.nombre}`,
        price: String(p.precio_mensual),
        priceCurrency: 'ARS',
        availability: 'https://schema.org/InStock',
      }))
    : []
  const detallePlanes = planes
    ?.map((p) => `${p.nombre} $${p.precio_mensual.toLocaleString('es-AR')}`)
    .join(', ')
  const respuestaPrecio = detallePlanes
    ? `Los planes mensuales en pesos son: ${detallePlanes}. Hay 21 días de prueba gratis, sin tarjeta.`
    : 'Los planes vigentes están en la página de precios.'
  return (
    <>
      <RevealObserver />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Products />
        <Benefits />
        <Cases />
        <Testimonials items={testimonios} />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'SoftwareApplication',
                name: 'Klia',
                applicationCategory: 'HealthApplication',
                operatingSystem: 'Web, iOS, Android',
                description: 'Plataforma SaaS para profesionales de la salud en Argentina. Gestión de agenda, historia clínica digital, cobros con Mercado Pago e inteligencia artificial.',
                url: 'https://www.klia.com.ar',
                offers,
                featureList: [
                  'Agenda sincronizada con Google Calendar',
                  'Cobros con Mercado Pago',
                  'Recordatorios de turnos por WhatsApp y correo',
                  'Informes con IA',
                  'Notas de voz transcritas con IA',
                  'Historia clínica digital',
                ],
              },
              {
                '@type': 'Organization',
                name: 'Klia',
                url: 'https://www.klia.com.ar',
                logo: 'https://www.klia.com.ar/klia-logo.png',
                contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: 'hola@klia.com.ar', availableLanguage: 'Spanish' },
                sameAs: ['https://www.instagram.com/klia_app/', 'https://www.facebook.com/kliaapp', 'https://www.linkedin.com/company/klia-app/'],
                areaServed: 'AR',
              },
              {
                '@type': 'FAQPage',
                mainEntity: [
                  { '@type': 'Question', name: '¿Tengo que preparar algo antes de cada sesión?', acceptedAnswer: { '@type': 'Answer', text: 'No. Klia organiza automáticamente los turnos del día y genera resúmenes clínicos con IA antes de cada sesión, sin que tengas que configurar nada.' } },
                  { '@type': 'Question', name: '¿Qué pasa con mi información clínica? ¿Es segura?', acceptedAnswer: { '@type': 'Answer', text: 'Sí. Los datos viajan y se guardan cifrados, cada profesional accede solo a sus propios pacientes y la base está inscripta ante la AAIP según la Ley 25.326 de Protección de Datos Personales.' } },
                  { '@type': 'Question', name: '¿Cómo funciona el cobro con Mercado Pago?', acceptedAnswer: { '@type': 'Answer', text: 'Vinculás tu propia cuenta de Mercado Pago y generás un link de pago por turno. El paciente paga desde su celular y el dinero se acredita directamente en tu cuenta: Klia no intermedia ni cobra ningún tipo de comisión por esos cobros. Disponible desde el plan Profesional.' } },
                  { '@type': 'Question', name: '¿Cuánto cuesta Klia?', acceptedAnswer: { '@type': 'Answer', text: respuestaPrecio } },
                  { '@type': 'Question', name: '¿Funciona para médicos además de psicólogos?', acceptedAnswer: { '@type': 'Answer', text: 'Sí. Klia está diseñado para todas las especialidades de salud: psicólogos, médicos clínicos, kinesiólogos, nutricionistas, odontólogos y más.' } },
                  { '@type': 'Question', name: '¿Los recordatorios por WhatsApp reducen las inasistencias a turnos médicos?', acceptedAnswer: { '@type': 'Answer', text: 'La evidencia clínica muestra que los recordatorios por WhatsApp reducen entre un 20 % y un 25 % las inasistencias. Klia envía un recordatorio automático por WhatsApp y correo antes de cada turno, y permite que el paciente confirme o cancele con anticipación.' } },
                  { '@type': 'Question', name: '¿Cómo funcionan los recordatorios de turnos en Klia?', acceptedAnswer: { '@type': 'Answer', text: 'Klia envía un recordatorio automático 24 horas antes de cada turno por WhatsApp y correo, desde un número verificado de Klia, sin configuración adicional. El paciente puede confirmar o cancelar directamente desde el mensaje.' } },
                  { '@type': 'Question', name: '¿Cuántos recordatorios incluye cada plan?', acceptedAnswer: { '@type': 'Answer', text: 'El plan Esencial incluye 30 recordatorios mensuales, el Profesional 100 y el Premium 150. El período de prueba gratuita incluye 30 mensajes.' } },
                  { '@type': 'Question', name: '¿El paciente debe dar su consentimiento para recibir mensajes por WhatsApp?', acceptedAnswer: { '@type': 'Answer', text: 'Sí. Klia solo envía recordatorios por WhatsApp a pacientes que dieron su consentimiento. Sin consentimiento registrado, el recordatorio se envía únicamente por correo.' } },
                ],
              },
            ],
          }),
        }}
      />
    </>
  )
}
