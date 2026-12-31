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

const TITLE = 'Cobros con Mercado Pago para profesionales de la salud | Klia'
const DESCRIPTION = 'Cobrá tus turnos con Mercado Pago desde Klia: link de pago, reservas con pago y confirmación automática. Acreditación directa en tu cuenta, sin comisión de Klia.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/cobros-mercado-pago/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia Cobros con Mercado Pago — El paciente paga y el turno se confirma solo',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.klia.com.ar/cobros-mercado-pago' },
  openGraph: { url: 'https://www.klia.com.ar/cobros-mercado-pago', title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

const URL_PAGINA = 'https://www.klia.com.ar/cobros-mercado-pago'

function getFaqs(precios: string) {
  return [
    { q: '¿Cómo cobro un turno con Mercado Pago desde Klia?', a: 'Al agendar un turno individual activás "Requerir pago previo" y Klia genera un link de pago de Mercado Pago y se lo envía al paciente por email. Para esto tenés que tener tu cuenta de Mercado Pago conectada.' },
    { q: '¿Klia cobra comisión por los cobros con Mercado Pago?', a: 'No. Al vincular tu cuenta de Mercado Pago, el cobro se acredita directamente en tu cuenta y Klia no cobra ningún tipo de comisión por esos pagos. Mercado Pago aplica su propia tarifa por procesar cada cobro, según las condiciones de tu cuenta. Klia solo cobra la suscripción mensual del plan.' },
    { q: '¿El dinero pasa por Klia?', a: 'No. El pago se realiza a través de la cuenta de Mercado Pago que vinculás a tu usuario de Klia y el dinero se acredita directamente en ella. Klia no recibe ni retiene los fondos: solo recibe la confirmación del cobro para actualizar el turno.' },
    { q: '¿Qué pasa cuando el paciente paga?', a: 'Klia recibe la confirmación de Mercado Pago, marca el turno como confirmado y pagado, le envía un email de confirmación al paciente y, si tenés Google Calendar conectado, sincroniza el turno.' },
    { q: '¿Cuánto tiempo tiene el paciente para pagar?', a: 'Lo definís vos en Ajustes: 24, 48 o 72 horas, o sin límite. El link muestra hasta cuándo es válido.' },
    { q: '¿Qué pasa si el paciente no paga a tiempo?', a: 'Cuando vence el plazo, el turno pendiente se cancela y Klia le avisa al paciente por email, una sola vez.' },
    { q: '¿Qué pasa si el pago es rechazado?', a: 'El paciente puede reintentar. Después de tres intentos rechazados, Klia cancela el turno y avisa por email al paciente y al profesional.' },
    { q: '¿Y si el paciente paga cuando el turno ya estaba cancelado?', a: 'Klia registra el pago y te envía un email para que decidas cómo seguir con ese paciente.' },
    { q: '¿Puedo cobrar por adelantado un turno recurrente?', a: 'El pago previo se ofrece al agendar turnos individuales, no en las series de turnos recurrentes.' },
    { q: '¿Mis pacientes pueden reservar y pagar online?', a: 'Sí. En tu página de reservas podés activar "Requiere pago para confirmar": el paciente elige día y horario, paga con Mercado Pago y recién ahí se crea el turno. También podés ofrecer transferencia bancaria como medio alternativo.' },
    { q: '¿Puedo registrar cobros en efectivo o por transferencia?', a: 'Sí. En Cobros registrás pagos en efectivo, transferencia o Mercado Pago, con pagos parciales, pagos a cuenta que se aplican del turno más antiguo al más reciente, y turnos bonificados.' },
    { q: '¿Cómo veo cuánto me deben?', a: 'En Cobros ves la deuda separada entre particulares y obras sociales, el top 3 de deudores, el filtro por mes y la exportación a CSV. También podés enviarle al paciente un resumen de su deuda por email.' },
    { q: '¿Guarda Klia los datos de las tarjetas?', a: 'No. El pago se completa en la pantalla segura de Mercado Pago. Klia solo recibe la confirmación del cobro y verifica que corresponda al turno y al monto antes de confirmarlo.' },
    { q: '¿En qué plan está incluido?', a: 'Cobros y la integración con Mercado Pago están disponibles desde el plan Profesional.' },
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

export default async function CobrosMercadoPagoPage() {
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
        featureList: ['Link de pago de Mercado Pago por turno', 'Cuenta de Mercado Pago propia de cada profesional vinculada a Klia', 'Acreditación directa del cobro en la cuenta del profesional', 'Sin comisión de Klia por los cobros con Mercado Pago', 'Confirmación automática del turno al pagar', 'Ventana de pago configurable', 'Reservas online con pago', 'Registro de cobros en efectivo, transferencia y Mercado Pago', 'Pagos parciales y pagos a cuenta', 'Deuda de particulares y obras sociales', 'Exportación de cobros a CSV'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Cobros con Mercado Pago', item: URL_PAGINA },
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
                <div className="eyebrow">Cobros con Mercado Pago</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Cobros con Mercado Pago: <em className="serif-it">el paciente paga y el turno se confirma solo.</em>
                </h1>
                <p className="lead">
                  Un link de pago por turno, reservas online con pago y control de lo que te deben. El dinero se acredita directo en tu cuenta de Mercado Pago, sin ninguna comisión de Klia.
                </p>
                <div className="nutri-cta-row">
                  <CobrosCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</CobrosCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito. Desde el plan Profesional.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">COBRO DE TURNO</div>
                      <div className="nutri-mock-title">Link de pago</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Pago</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Aprobado</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Medio</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Mercado Pago</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Turno</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Confirmado</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Link enviado al paciente</div>
                      <div className="nutri-meal-detail">Por email, con el monto y el plazo para pagar</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Pago confirmado</div>
                      <div className="nutri-meal-detail">El turno pasa a confirmado y pagado</div>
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
                ¿Cómo funcionan los <em className="serif-it">cobros con Mercado Pago?</em>
              </h2>
              <p className="lead">
                Cada profesional conecta su propia cuenta de Mercado Pago a Klia. Al agendar un turno, Klia genera un link de pago y se lo envía al paciente; cuando el pago se aprueba, el turno queda confirmado y pagado sin que tengas que revisar nada. El dinero se acredita directamente en tu cuenta y Klia no cobra ningún tipo de comisión por esos cobros. Está disponible desde el plan Profesional.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Cobrar sin perseguir</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Del turno al pago, <em className="serif-it">sin pasos manuales.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconWallet /></div>
                <h3>Link de pago por turno</h3>
                <p>Al agendar un turno individual activás el pago previo y Klia le envía el link al paciente por email.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Tu cuenta, tu dinero</h3>
                <p>Vinculás tu propia cuenta de Mercado Pago y los pagos se acreditan directamente ahí. Klia no cobra ninguna comisión por esos cobros.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconCalendarGreen /></div>
                <h3>Confirmación automática</h3>
                <p>Cuando el pago se aprueba, el turno pasa a confirmado y pagado, y el paciente recibe su confirmación por email.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconReceipt /></div>
                <h3>Plazo para pagar a tu medida</h3>
                <p>Elegís 24, 48 o 72 horas, o sin límite. El paciente ve hasta cuándo es válido el link.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCheckSmall /></div>
                <h3>Vencimiento con aviso</h3>
                <p>Si el plazo vence sin pago, el turno pendiente se cancela y el paciente recibe un solo aviso por email.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Pagos rechazados</h3>
                <p>Después de tres intentos rechazados, Klia cancela el turno y avisa al paciente y al profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconChart /></div>
                <h3>Mensaje para tus pacientes</h3>
                <p>Podés sumar un mensaje personalizado al email con el link de pago.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Reservas online con pago</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  El paciente reserva, <em className="serif-it">paga y recién ahí se crea el turno.</em>
                </h2>
                <p className="lead">
                  En tu página de reservas podés exigir el pago para confirmar, así no ocupás agenda con turnos que nadie paga.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Activás “Requiere pago para confirmar” en Ajustes</CheckItem>
                  <CheckItem>El paciente elige día y horario, y paga con Mercado Pago</CheckItem>
                  <CheckItem>Si no pagó, el turno no se crea</CheckItem>
                  <CheckItem>Transferencia bancaria como medio alternativo, si la cargás</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">TU PÁGINA DE RESERVAS</div>
                      <div className="nutri-mock-title">Reserva con pago</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Día y horario</div>
                      <div className="nutri-meal-detail">El paciente elige entre tus horarios libres</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Pago</div>
                      <div className="nutri-meal-detail">Mercado Pago, directo a tu cuenta</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Turno</div>
                      <div className="nutri-meal-detail">Se crea cuando el pago se aprueba</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div className="nutri-row reverse">
              <div className="nutri-col">
                <div className="eyebrow">Cobros y deuda</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Todo lo que cobrás <em className="serif-it">y todo lo que te deben.</em>
                </h2>
                <p className="lead">
                  Además del link de pago, registrás los cobros que recibís por otras vías y ves la deuda de cada paciente. Desde el plan Profesional.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Cobros en efectivo, transferencia o Mercado Pago</CheckItem>
                  <CheckItem>Pagos parciales, pagos a cuenta que se aplican del turno más antiguo al más reciente y turnos bonificados</CheckItem>
                  <CheckItem>Deuda separada entre particulares y obras sociales, con el top 3 de deudores</CheckItem>
                  <CheckItem>Filtro por mes y exportación a CSV</CheckItem>
                  <CheckItem>Resumen de deuda por email al paciente</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">COBROS</div>
                      <div className="nutri-mock-title">Deuda del mes</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Particulares y co-pagos</div>
                      <div className="nutri-meal-detail">Mes en curso y deuda total</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Obras sociales</div>
                      <div className="nutri-meal-detail">Mes en curso y deuda total</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Top 3 deudores</div>
                      <div className="nutri-meal-detail">Los pacientes con más saldo pendiente</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Cobro directo y seguro</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  El dinero va a tu cuenta, <em className="serif-it">Klia no cobra comisión.</em>
                </h2>
                <p className="lead">
                  Al vincular tu cuenta de Mercado Pago, el paciente paga en la pantalla segura de Mercado Pago y el cobro se acredita directamente en tu cuenta. Klia solo recibe la confirmación y no cobra ningún tipo de comisión por esos pagos; Mercado Pago aplica su propia tarifa según las condiciones de tu cuenta.
                </p>
                <ul className="nutri-list">
                  <CheckItem>El cobro se acredita directamente en tu cuenta de Mercado Pago vinculada</CheckItem>
                  <CheckItem>Klia no cobra ningún tipo de comisión por esos cobros</CheckItem>
                  <CheckItem>Klia no guarda datos de tarjetas</CheckItem>
                  <CheckItem>Antes de confirmar el turno verifica que el pago corresponda a ese turno y al monto</CheckItem>
                  <CheckItem>Si el pago llega con el turno ya cancelado, te avisa por email</CheckItem>
                  <CheckItem>Cada confirmación queda registrada en el turno</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">PAGO</div>
                      <div className="nutri-mock-title">Verificación</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Turno y monto</div>
                      <div className="nutri-meal-detail">Se comprueban antes de confirmar</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Resultado</div>
                      <div className="nutri-meal-detail">Turno confirmado y pagado, o aviso al profesional</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Cómo empezar */}
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head tight">
              <div className="eyebrow">Cómo empezar</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Probalo <em className="serif-it">21 días</em> sin costo.
              </h2>
            </div>
            <div className="nutri-steps">
              <div className="nutri-step">
                <div className="nutri-step-num">01</div>
                <h3>Creá tu cuenta</h3>
                <p>Registrate con tu email y elegí tu especialidad.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">02</div>
                <h3>Conectá Mercado Pago</h3>
                <p>En Ajustes, en Integraciones, vinculás tu cuenta de Mercado Pago.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Agendá un turno con pago previo</h3>
                <p>Activá “Requerir pago previo” y Klia envía el link al paciente.</p>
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
                Tu tiempo es para tus pacientes, <em className="serif-it" style={{ color: 'var(--coral)' }}>no para administrar.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis y cobrá tus turnos sin perseguir a nadie.</p>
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
