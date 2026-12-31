import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import FacturacionCta from './FacturacionCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'

// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Facturación a obras sociales para profesionales de la salud | Klia'
const DESCRIPTION = 'Liquidá el mes por obra social, descargá el Excel y generá las planillas de asistencia en PDF para Hospital Italiano, IOMA, Swiss Medical y PAMI. 21 días gratis.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/facturacion-obras-sociales/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia Facturación OS — Liquidá tus obras sociales en minutos',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

const URL_PAGINA = 'https://www.klia.com.ar/facturacion-obras-sociales'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PAGINA },
  openGraph: { url: URL_PAGINA, title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

function getFaqs(precios: string) {
  return [
    { q: '¿Qué hace el módulo de facturación a obras sociales de Klia?', a: 'Calcula cada mes cuántos turnos realizaste por obra social y a cuánto equivalen según tu honorario, te muestra el detalle por paciente, genera el Excel de la liquidación y arma las planillas de asistencia en PDF para presentar a la obra social.' },
    { q: '¿Cómo calcula el importe de la liquidación?', a: 'Elegís el mes y el año, y Klia cuenta los turnos de los pacientes de cada obra social. Multiplica esa cantidad por el honorario por turno que cargaste para esa obra social, y te muestra pacientes, turnos e importe total.' },
    { q: '¿Se cuentan los turnos en los que el paciente no vino?', a: 'Sí. Para las obras sociales, Klia cuenta como cobrables tanto los turnos realizados como los turnos en los que el paciente no asistió. Esa regla es independiente de la política de inasistencias que uses con tus pacientes particulares.' },
    { q: '¿Qué planillas de asistencia en PDF genera?', a: 'Hospital Italiano, IOMA, Swiss Medical y PAMI tienen planilla propia. También hay plantillas para otras obras sociales, como OMINT, OSPETELCO y la Obra Social de Choferes de Camiones.' },
    { q: '¿Qué pasa si mi obra social no tiene planilla en Klia?', a: 'Podés cargarla igual en tus ajustes y usar la liquidación y el Excel. Para generar el PDF hace falta una plantilla: si tu obra social no la tiene, Klia te pide que contactes al soporte para sumarla.' },
    { q: '¿Cómo genero la planilla de un paciente?', a: 'Desde la solapa de facturación de la ficha del paciente, con el botón para generar la planilla de la obra social. Elegís el mes y Klia usa los turnos del paciente en ese período.' },
    { q: '¿Qué son los turnos a declarar?', a: 'Son turnos que querés incluir en la planilla pero que no están en tu agenda. Los cargás con su fecha y su hora de entrada y de salida, y se suman a los registrados al armar el PDF.' },
    { q: '¿La planilla incluye mi firma?', a: 'Si cargaste tu firma escaneada en los ajustes, Klia la incluye en las planillas que lo permiten. Algunas obras sociales piden firma manuscrita: en esos casos la planilla se genera sin firmas para que la firmes a mano.' },
    { q: '¿Klia emite la factura electrónica?', a: 'Hoy no. Klia calcula la liquidación, genera el Excel y las planillas de asistencia; la factura la emitís con tu sistema habitual.' },
    { q: '¿Puedo liquidar turnos en dólares o euros?', a: 'La liquidación de obras sociales solo contempla importes en pesos argentinos. Si en el período hay turnos en dólares o euros, Klia te avisa cuántos son.' },
    { q: '¿Klia me avisa cuando se vence una autorización?', a: 'Sí. Si cargaste la vigencia de la autorización del paciente, Klia marca en su ficha y en las atenciones del día cuando la autorización está vencida o vence en los próximos 7 días.' },
    { q: '¿Qué datos del paciente aparecen en la liquidación?', a: 'Nombre y apellido, número de afiliado y número de autorización, junto con la cantidad de turnos y el importe de cada paciente.' },
    { q: '¿Desde qué plan está disponible la facturación a obras sociales?', a: 'Desde el plan Profesional, y también en el Premium. El plan Esencial no incluye este módulo.' },
    { q: '¿Cuánto cuesta Klia?', a: precios },
  ]
}

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li>
      <span className="nutri-list-ico"><IconCheckSmall /></span>
      <span>{children}</span>
    </li>
  )
}

export default async function FacturacionOSPage() {
  const planes = await getPlanes()
  const detalle = planes
    ?.map((p) => `${p.nombre} $${p.precio_mensual.toLocaleString('es-AR')}`)
    .join(', ')
  const faqs = getFaqs(
    detalle
      ? `Los planes mensuales en pesos son: ${detalle}. Hay 21 días de prueba gratis, sin tarjeta.`
      : 'Podés ver los planes vigentes en la página de precios. Hay 21 días de prueba gratis, sin tarjeta.'
  )
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Klia',
        url: URL_PAGINA,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: 'es-AR',
        description: DESCRIPTION,
        audience: { '@type': 'Audience', audienceType: 'Profesionales de la salud', geographicArea: { '@type': 'Country', name: 'Argentina' } },
        featureList: ['Liquidación mensual por obra social', 'Detalle por paciente con afiliado y autorización', 'Exportación a Excel por obra social', 'Honorario por obra social con historial', 'Planillas de asistencia en PDF', 'Turnos a declarar', 'Firma escaneada en las planillas', 'Aviso de autorizaciones vencidas'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Facturación a obras sociales', item: URL_PAGINA },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Nav />
      <main className="nutri-page">
        {/* Hero */}
        <section className="nutri-hero">
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Facturación a obras sociales</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Facturación a obras sociales: <em className="serif-it">liquidá el mes en minutos.</em>
                </h1>
                <p className="lead">
                  Klia cuenta los turnos de cada paciente por obra social, calcula el importe según tu honorario y te da el Excel de la liquidación y las planillas de asistencia en PDF.
                </p>
                <div className="nutri-cta-row">
                  <FacturacionCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</FacturacionCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito. Disponible desde el plan Profesional.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">LIQUIDACIÓN</div>
                      <div className="nutri-mock-title">Obras sociales del mes</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Período</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Mes y año</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Importe</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Por obra social</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Salida</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Excel y PDF</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Detalle por paciente</div>
                      <div className="nutri-meal-detail">Afiliado, autorización, turnos e importe</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Planilla de asistencia</div>
                      <div className="nutri-meal-detail">PDF listo para presentar</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Qué es */}
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head tight" style={{ marginBottom: 0 }}>
              <div className="eyebrow">En pocas palabras</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                ¿Qué es la <em className="serif-it">facturación a obras sociales de Klia?</em>
              </h2>
              <p className="lead">
                Es el módulo que arma tu liquidación mensual por obra social. Cada mes, Klia cuenta los turnos de los pacientes de cada obra social, los multiplica por tu honorario y te muestra el total con el detalle por paciente. Desde ahí descargás el Excel, y desde la ficha del paciente generás la planilla de asistencia en PDF. Está disponible en los planes Profesional y Premium.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Del turno a la presentación</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Todo lo que necesitás para <em className="serif-it">cerrar el mes.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCalendarGreen /></div>
                <h3>Liquidación mensual</h3>
                <p>Elegís el mes y el año, y ves por cada obra social cuántos pacientes, cuántos turnos y qué importe.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Detalle por paciente</h3>
                <p>Nombre, número de afiliado, número de autorización, turnos del mes e importe de cada uno.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconChart /></div>
                <h3>Excel por obra social</h3>
                <p>Descargás la liquidación de cada obra social en Excel, y Klia la deja registrada como generada.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconWallet /></div>
                <h3>Honorario por obra social</h3>
                <p>Cargás el honorario por turno de cada obra social en tus ajustes. Si lo cambiás, Klia guarda el valor anterior en un historial.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconReceipt /></div>
                <h3>Planilla de asistencia en PDF</h3>
                <p>Desde la ficha del paciente generás la planilla del mes con la plantilla de su obra social.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCalendarGreen /></div>
                <h3>Turnos a declarar</h3>
                <p>Sumás a la planilla turnos que no están en tu agenda, con su fecha y su hora de entrada y de salida.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Tu firma escaneada</h3>
                <p>Si la cargaste en tus ajustes, Klia la incluye en las planillas que lo permiten.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Aviso de autorizaciones</h3>
                <p>Klia marca en la ficha y en las atenciones del día las autorizaciones vencidas o que vencen en 7 días.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Cómo se calcula</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Una cuenta simple, <em className="serif-it">sin planilla de cálculo.</em>
                </h2>
                <p className="lead">
                  La liquidación sale de los turnos que ya tenés en la agenda y del honorario de cada obra social.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Cuenta los turnos realizados de los pacientes asignados a cada obra social</CheckItem>
                  <CheckItem>Los turnos en los que el paciente no asistió también cuentan como cobrables para las obras sociales</CheckItem>
                  <CheckItem>El importe es la cantidad de turnos por el honorario cargado para esa obra social</CheckItem>
                  <CheckItem>Solo contempla importes en pesos: si hay turnos en dólares o euros, te avisa</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">CÁLCULO</div>
                      <div className="nutri-mock-title">Por obra social</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Turnos del mes</div>
                      <div className="nutri-meal-detail">Realizados y ausencias sin aviso</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Honorario por turno</div>
                      <div className="nutri-meal-detail">El que cargaste para esa obra social</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Planillas de asistencia</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  La planilla de tu obra social, <em className="serif-it">lista en PDF.</em>
                </h2>
                <p className="lead">
                  Klia ya trae el formato de varias obras sociales, para que no tengas que armarlo a mano cada mes.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Planilla propia para Hospital Italiano, IOMA, Swiss Medical y PAMI</CheckItem>
                  <CheckItem>Plantillas para otras, como OMINT, OSPETELCO y la Obra Social de Choferes de Camiones</CheckItem>
                  <CheckItem>Con tus datos de prestador, los del paciente, su número de afiliado y su autorización</CheckItem>
                  <CheckItem>Si tu obra social pide firma manuscrita, la planilla sale sin firmas para que la firmes a mano</CheckItem>
                  <CheckItem>Si tu obra social no tiene plantilla, escribinos y la sumamos</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">PLANILLA</div>
                      <div className="nutri-mock-title">Asistencia del mes</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Turnos registrados</div>
                      <div className="nutri-meal-detail">Los de tu agenda, con fecha y horario</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Turnos a declarar</div>
                      <div className="nutri-meal-detail">Los que sumás a mano</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head tight">
              <div className="eyebrow">Cómo empezar</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Probalo <em className="serif-it">21 días</em> sin costo.
              </h2>
              <p className="lead">
                Si además trabajás con informes para obras sociales, mirá cómo <a href="/informes-con-ia" style={{ color: 'var(--klia)', textDecoration: 'underline' }}>Klia arma el borrador con tus notas</a>.
              </p>
            </div>
            <div className="nutri-steps">
              <div className="nutri-step">
                <div className="nutri-step-num">01</div>
                <h3>Cargá tu obra social</h3>
                <p>En tus ajustes, con el honorario por turno y, si la tenés, tu firma escaneada.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">02</div>
                <h3>Asignala a tus pacientes</h3>
                <p>Registrás su obra social, número de afiliado y autorización.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Cerrá el mes</h3>
                <p>Calculás la liquidación, descargás el Excel y generás las planillas desde cada ficha.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div className="nutri-head">
              <div className="eyebrow">Preguntas frecuentes</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Lo que preguntan <em className="serif-it">los profesionales.</em>
              </h2>
              <p className="lead">
                Mirá el detalle de <a href="/precios" style={{ color: 'var(--klia)', textDecoration: 'underline' }}>planes y precios</a> o las <a href="/faq" style={{ color: 'var(--klia)', textDecoration: 'underline' }}>preguntas generales sobre Klia</a>.
              </p>
            </div>
            <div className="nutri-grid">
              {faqs.map(({ q, a }) => (
                <div className="card nutri-card" key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="nutri-cta">
          <div className="container">
            <div className="nutri-cta-inner">
              <h2 className="nutri-cta-title">
                Menos planillas a mano, <em className="serif-it" style={{ color: 'var(--coral)' }}>más tiempo para tus pacientes.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis y liquidá tu próximo mes en minutos.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <FacturacionCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</FacturacionCta>
                <DemoCta location="cta_final" className="btn btn-lg btn-demo" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
