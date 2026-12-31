import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import CobrosCta from './CobrosCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'

// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Cobros y deuda de pacientes para profesionales de la salud | Klia'
const DESCRIPTION = 'Registrá cobros, pagos parciales y pagos a cuenta, mirá cuánto te deben particulares y obras sociales, y avisá la deuda por email. 21 días gratis.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/cobros-y-deuda/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia Cobros y deuda — Sabé quién te debe, en un vistazo',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

const URL_PAGINA = 'https://www.klia.com.ar/cobros-y-deuda'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PAGINA },
  openGraph: { url: URL_PAGINA, title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

function getFaqs(precios: string) {
  return [
    { q: '¿Qué es el módulo de cobros y deuda de Klia?', a: 'Es el lugar donde registrás lo que te pagan tus pacientes y ves lo que te deben. Separa la deuda de pacientes particulares y de obras sociales, muestra los mayores deudores y te deja avisar a cada paciente por email.' },
    { q: '¿Qué medios de pago puedo registrar?', a: 'Efectivo, transferencia y Mercado Pago. Al registrar un cobro elegís el medio, la fecha y, si querés, una nota con el comprobante o alguna observación.' },
    { q: '¿Puedo registrar pagos parciales?', a: 'Sí. Si el paciente paga menos que el total del turno, el turno queda como pago parcial y Klia te muestra el saldo que falta. Podés ir sumando cobros hasta completarlo.' },
    { q: '¿Qué es un pago a cuenta?', a: 'Es cuando el paciente te entrega un monto que no corresponde a un turno puntual. Klia lo aplica a sus turnos pendientes, empezando por el más antiguo y siguiendo hacia el más reciente.' },
    { q: '¿Qué significa bonificar un turno?', a: 'Es marcar el turno como bonificado, es decir, sin cargo. Un turno bonificado no suma a la deuda del paciente.' },
    { q: '¿Klia separa la deuda de particulares y de obras sociales?', a: 'Sí. El panel muestra por separado lo adeudado por pacientes particulares y por obras sociales, con el total histórico y el del mes en curso, y podés filtrar el listado por cobertura.' },
    { q: '¿Se cobran los turnos en los que el paciente no vino?', a: 'Lo decidís vos. En la política de cobros activás o no que las ausencias se incluyan en la deuda, y podés configurar excepciones por paciente.' },
    { q: '¿Puedo ver la deuda de meses anteriores?', a: 'Sí. El listado se filtra por mes actual, mes anterior, últimos 6 meses, año en curso o histórico. Y en la ficha de cobros de cada paciente ves la deuda total de todos los meses.' },
    { q: '¿Puedo enviarle al paciente un resumen de lo que debe?', a: 'Sí. Desde el detalle del paciente le enviás por email el resumen del mes en curso, con sus turnos, el total, lo ya abonado y el saldo pendiente. El paciente tiene que tener un email cargado.' },
    { q: '¿Klia puede avisar la deuda automáticamente?', a: 'Sí, con el aviso de deuda. Elegís cuándo enviarlo: 24, 48 o 72 horas después del turno, a los 7 días o a fin de mes. Se envía un solo aviso por turno y solo a pacientes particulares: no aplica a obras sociales, turnos bonificados, ausencias ni cancelaciones.' },
    { q: '¿Puedo exportar los cobros?', a: 'Sí. El botón Exportar descarga en CSV el listado que estás viendo, con paciente, fecha, cobertura, monto, cobrado, saldo y estado de cada turno.' },
    { q: '¿Funciona con dólares y euros?', a: 'Sí. Podés cobrar en pesos, dólares o euros, y los totales se muestran separados por moneda para que no se mezclen.' },
    { q: '¿Puedo corregir un cobro cargado por error?', a: 'Sí. Podés eliminar un cobro desde el historial del turno, con una confirmación previa, y el saldo se actualiza.' },
    { q: '¿Mi asistente puede registrar cobros?', a: 'Sí. Las asistentes, disponibles en el plan Premium, gestionan los turnos y los cobros, pero no tienen acceso al historial clínico de los pacientes.' },
    { q: '¿Cómo cobro por adelantado con Mercado Pago?', a: 'Eso lo resuelve la página de cobros con Mercado Pago: el paciente paga con un link y el dinero va directo a tu cuenta, sin comisión de Klia. Los turnos pagados de esa forma quedan marcados como pagados y no suman a la deuda.' },
    { q: '¿Desde qué plan está disponible?', a: 'El módulo de cobros está en los planes Profesional y Premium. El aviso de deuda automático también. El plan Esencial no los incluye.' },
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

export default async function CobrosDeudaPage() {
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
        featureList: ['Registro de cobros por turno', 'Pagos parciales con saldo visible', 'Pago a cuenta aplicado del turno más antiguo al más reciente', 'Bonificación de turnos', 'Deuda separada por particulares y obras sociales', 'Top 3 de deudores', 'Resumen de deuda por email', 'Aviso de deuda automático', 'Exportación a CSV', 'Cobros en pesos, dólares y euros'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Cobros y deuda', item: URL_PAGINA },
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
                <div className="eyebrow">Cobros y deuda</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Cobros y deuda de pacientes: <em className="serif-it">sabé quién te debe, en un vistazo.</em>
                </h1>
                <p className="lead">
                  Registrá lo que te pagan, aceptá pagos parciales y pagos a cuenta, y mirá por separado lo que te deben pacientes particulares y obras sociales. Y si querés, Klia avisa la deuda por email.
                </p>
                <div className="nutri-cta-row">
                  <CobrosCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</CobrosCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito. Disponible desde el plan Profesional.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">COBROS</div>
                      <div className="nutri-mock-title">Deuda del consultorio</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Particulares</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Y co-pagos</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Obras sociales</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Por separado</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Deudores</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Top 3</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Pago parcial</div>
                      <div className="nutri-meal-detail">Klia muestra el saldo que falta</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Resumen por email</div>
                      <div className="nutri-meal-detail">El paciente ve turnos, abonado y saldo</div>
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
                ¿Qué es el módulo de <em className="serif-it">cobros y deuda de Klia?</em>
              </h2>
              <p className="lead">
                Es el módulo donde registrás los cobros de cada turno y controlás la deuda de tus pacientes. Acepta efectivo, transferencia y Mercado Pago, permite pagos parciales y pagos a cuenta, y muestra por separado lo adeudado por particulares y por obras sociales. Desde ahí también enviás al paciente un resumen por email, o dejás que Klia le avise la deuda automáticamente. Está disponible en los planes Profesional y Premium.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Todo en un lugar</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Todo lo que necesitás para <em className="serif-it">cobrar sin perder el hilo.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconWallet /></div>
                <h3>Cobros por turno</h3>
                <p>Registrás el monto, el medio de pago (efectivo, transferencia o Mercado Pago), la fecha y una nota opcional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Pagos parciales</h3>
                <p>Si el paciente paga una parte, el turno queda como pago parcial y ves exactamente cuánto falta.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconReceipt /></div>
                <h3>Pago a cuenta</h3>
                <p>Cargás un monto del paciente y Klia lo aplica a sus turnos pendientes, del más antiguo al más reciente.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCalendarGreen /></div>
                <h3>Turnos bonificados</h3>
                <p>Marcás un turno sin cargo y deja de sumar a la deuda del paciente.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconChart /></div>
                <h3>Particulares y obras sociales</h3>
                <p>La deuda se muestra por separado, con el total histórico y el del mes en curso, y filtros por cobertura y estado.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Top 3 de deudores</h3>
                <p>Ves de un vistazo quiénes son los tres pacientes con más saldo pendiente, con su cobertura.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Resumen por email</h3>
                <p>Le enviás al paciente el resumen del mes con sus turnos, lo que abonó y el saldo pendiente.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconReceipt /></div>
                <h3>Exportación a CSV</h3>
                <p>Descargás el listado que estás viendo, con monto, cobrado, saldo y estado de cada turno.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Deuda</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  La deuda de cada paciente, <em className="serif-it">mes a mes y en total.</em>
                </h2>
                <p className="lead">
                  Filtrás el listado por período y, en el detalle de cada paciente, ves lo que debe sumando todos los meses.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Período: mes actual, mes anterior, últimos 6 meses, año en curso o histórico</CheckItem>
                  <CheckItem>Estado: pendiente, pago parcial o bonificado</CheckItem>
                  <CheckItem>Buscador por paciente, que encuentra al paciente sin importar el filtro activo</CheckItem>
                  <CheckItem>Totales separados por moneda: pesos, dólares y euros</CheckItem>
                  <CheckItem>Las ausencias suman a la deuda solo si vos lo decidís, con excepciones por paciente</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">PACIENTE</div>
                      <div className="nutri-mock-title">Deuda total, todos los meses</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Turnos con saldo</div>
                      <div className="nutri-meal-detail">Pendientes y con pago parcial</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Pago a cuenta</div>
                      <div className="nutri-meal-detail">Se aplica al turno más antiguo primero</div>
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
                <div className="eyebrow">Aviso de deuda</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Que Klia le avise al paciente, <em className="serif-it">así no tenés que reclamar vos.</em>
                </h2>
                <p className="lead">
                  Con el aviso de deuda, Klia le envía un email al paciente particular que no pagó el turno. Vos elegís cuándo.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Se envía 24, 48 o 72 horas después del turno, a los 7 días o a fin de mes</CheckItem>
                  <CheckItem>Un solo aviso por turno</CheckItem>
                  <CheckItem>No aplica a obras sociales, turnos bonificados, ausencias ni cancelaciones</CheckItem>
                  <CheckItem>Lo configurás desde tus ajustes y podés desactivarlo cuando quieras</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">AJUSTES</div>
                      <div className="nutri-mock-title">Aviso de deuda</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Cuándo enviar</div>
                      <div className="nutri-meal-detail">Desde 24 horas hasta fin de mes</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Solo particulares</div>
                      <div className="nutri-meal-detail">Un email por turno impago</div>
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
                Si preferís que el paciente pague por adelantado, mirá cómo <a href="/cobros-mercado-pago" style={{ color: 'var(--klia)', textDecoration: 'underline' }}>cobrar con Mercado Pago desde Klia</a>.
              </p>
            </div>
            <div className="nutri-steps">
              <div className="nutri-step">
                <div className="nutri-step-num">01</div>
                <h3>Agendá y atendé</h3>
                <p>Los turnos realizados con monto pendiente aparecen solos en Cobros.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">02</div>
                <h3>Registrá el cobro</h3>
                <p>Elegís el medio de pago y el monto. Si es parcial, queda el saldo.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Controlá la deuda</h3>
                <p>Mirás el panel, mandás el resumen y activás el aviso automático.</p>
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
                Cobrá lo que corresponde, <em className="serif-it" style={{ color: 'var(--coral)' }}>sin llevar la cuenta a mano.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis y ordená tus cobros desde hoy.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <CobrosCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</CobrosCta>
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
