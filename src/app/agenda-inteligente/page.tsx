import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import AgendaCta from './AgendaCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'

// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Agenda de turnos para profesionales de la salud | Klia'
const DESCRIPTION = 'Agenda de turnos con vistas día, semana y mes, turnos recurrentes, aviso de superposiciones, videollamadas con Meet y Google Calendar. 21 días gratis, sin tarjeta.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/agenda-inteligente/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia Agenda inteligente — Tus turnos en orden, sin que se pisen',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

const URL_PAGINA = 'https://www.klia.com.ar/agenda-inteligente'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PAGINA },
  openGraph: { url: URL_PAGINA, title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

function getFaqs(precios: string) {
  return [
    { q: '¿Qué vistas tiene la agenda de Klia?', a: 'La agenda tiene vista de día, de semana y de mes. En el celular se abre en la vista de día.' },
    { q: '¿Puedo agendar turnos recurrentes?', a: 'Sí: semanales, quincenales o mensuales. Podés cambiar el día y la hora de la serie, renovarla o eliminar los turnos futuros. Al crearla, Klia detecta las fechas con conflicto y podés crear la serie omitiéndolas.' },
    { q: '¿Qué pasa si agendo dos turnos a la misma hora?', a: 'Klia revisa tus turnos y entrevistas de ese día. Si el horario está ocupado te avisa con qué paciente se superpone y te ofrece agendar como sobreturno. Si el horario está reservado con pago pendiente, se libera automáticamente si no se abona en el tiempo configurado.' },
    { q: '¿La agenda se sincroniza con Google Calendar?', a: 'Sí. Conectás tu cuenta de Google y tus turnos se crean como eventos en tu calendario; los eventos de tu Google Calendar también se ven en la agenda de Klia.' },
    { q: '¿Cómo hago turnos por videollamada?', a: 'Al agendar elegís la modalidad videollamada. Con Google Calendar conectado, Klia crea el evento con un enlace de Google Meet, que ves en el detalle del turno y que se incluye en el recordatorio por email.' },
    { q: '¿Puedo agendar una primera entrevista con alguien que todavía no es paciente?', a: 'Sí. Las entrevistas se cargan con nombre, apellido, teléfono, email, fecha, hora, duración y costo, y también se controlan contra tus otros turnos.' },
    { q: '¿Qué estados puede tener un turno?', a: 'Pendiente, confirmado, realizado, ausente y cancelado. Al cancelar podés registrar el motivo.' },
    { q: '¿La agenda respeta mis horarios y los feriados?', a: 'Sí. Cargás tus días y horarios de atención y la agenda marca los días no laborales. También podés activar los feriados nacionales y los de tu provincia para verlos en la agenda.' },
    { q: '¿Puedo atender en más de una sede?', a: 'Sí. Cargás tus sedes, presenciales u online, cada una con su horario. Cuando tenés dos o más, podés ver todas juntas o filtrar por sede.' },
    { q: '¿Cómo funcionan los recordatorios de turnos?', a: 'Klia envía un recordatorio automático por email, con enlaces para confirmar o cancelar el turno, y por WhatsApp a los pacientes que dieron su consentimiento. Podés desactivarlo desde Ajustes.' },
    { q: '¿Puede mi secretaria manejar la agenda?', a: 'Sí, con el módulo de asistentes, disponible en el plan Premium. La asistente gestiona turnos y cobros, pero no accede a la historia clínica.' },
    { q: '¿En qué plan está incluida la agenda?', a: 'La agenda está incluida en todos los planes de Klia. Los tipos de turno propios están desde el plan Profesional y las asistentes, en el plan Premium.' },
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

export default async function AgendaInteligentePage() {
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
        featureList: ['Agenda con vistas de día, semana y mes', 'Turnos recurrentes semanales, quincenales y mensuales', 'Aviso de superposición de horarios y sobreturnos', 'Primeras entrevistas con personas que todavía no son pacientes', 'Videollamadas con enlace de Google Meet', 'Sincronización con Google Calendar', 'Horarios de atención por día y feriados nacionales y provinciales', 'Agenda por sede', 'Recordatorios automáticos por email y WhatsApp'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Agenda inteligente', item: URL_PAGINA },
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
                <div className="eyebrow">Agenda inteligente</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Agenda inteligente: <em className="serif-it">tus turnos en orden, sin que se pisen.</em>
                </h1>
                <p className="lead">
                  Vistas por día, semana y mes, turnos recurrentes, aviso de superposiciones, videollamadas con Meet y sincronización con Google Calendar. Una agenda que respeta tus horarios y tus feriados.
                </p>
                <div className="nutri-cta-row">
                  <AgendaCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</AgendaCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito. La agenda está en todos los planes.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">AGENDA</div>
                      <div className="nutri-mock-title">Semana</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Vista</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Semana</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Aviso</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Superposición</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Sync</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Google</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Horario ocupado</div>
                      <div className="nutri-meal-detail">Klia te avisa y podés agendar como sobreturno</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Videollamada</div>
                      <div className="nutri-meal-detail">Con enlace de Meet en el evento de tu calendario</div>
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
                ¿Cómo funciona la <em className="serif-it">agenda de Klia?</em>
              </h2>
              <p className="lead">
                La agenda de Klia reúne tus turnos, tus primeras entrevistas y los eventos de tu Google Calendar en una sola grilla, con vistas por día, semana y mes. Al agendar, Klia revisa que el horario no se pise con otro turno o entrevista; si se superpone, te avisa y podés agendarlo como sobreturno. Respeta tus horarios de atención por día y marca los feriados. Está incluida en todos los planes.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Tu día de un vistazo</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Todo lo que necesitás para <em className="serif-it">organizar tus turnos.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCalendarGreen /></div>
                <h3>Vistas día, semana y mes</h3>
                <p>Elegís cómo mirar tu agenda. En el celular se abre directamente en la vista de día.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconReceipt /></div>
                <h3>Turnos recurrentes</h3>
                <p>Series semanales, quincenales o mensuales. Podés cambiar el día y la hora de la serie, renovarla o eliminar los turnos futuros.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconCheckSmall /></div>
                <h3>Aviso de superposición</h3>
                <p>Klia revisa tus turnos y entrevistas. Si el horario está ocupado, te avisa y te deja agendar como sobreturno.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconShare /></div>
                <h3>Primeras entrevistas</h3>
                <p>Agendás una entrevista inicial con alguien que todavía no es paciente: nombre, contacto, fecha, hora, duración y costo.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconWallet /></div>
                <h3>Videollamadas con Meet</h3>
                <p>Elegís modalidad presencial o videollamada. Con Google Calendar conectado, el turno se crea con un enlace de Meet.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconChart /></div>
                <h3>Google Calendar</h3>
                <p>Tus turnos se crean como eventos en tu calendario, y los eventos de tu Google Calendar se ven en la agenda de Klia.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconCalendarGreen /></div>
                <h3>Horarios y feriados</h3>
                <p>La agenda marca los días no laborales según tus horarios de atención y los feriados nacionales o provinciales que actives.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Estado de cada turno</h3>
                <p>Pendiente, confirmado, realizado, ausente o cancelado con su motivo: sabés de un vistazo cómo está cada turno.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Sin superposiciones</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Si el horario está ocupado, <em className="serif-it">Klia te lo avisa.</em>
                </h2>
                <p className="lead">
                  Antes de agendar, Klia compara el horario con tus turnos y entrevistas de ese día.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Te dice con qué paciente está ocupado el horario</CheckItem>
                  <CheckItem>Un horario reservado con pago pendiente se libera si no se paga a tiempo</CheckItem>
                  <CheckItem>Podés agendar igual como sobreturno, si lo decidís</CheckItem>
                  <CheckItem>En una serie recurrente ves las fechas con conflicto y podés crearla omitiéndolas</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">CONFLICTOS</div>
                      <div className="nutri-mock-title">Horario ocupado</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Aviso antes de agendar</div>
                      <div className="nutri-meal-detail">Con el nombre del paciente que ya tiene ese horario</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Agendar como sobreturno</div>
                      <div className="nutri-meal-detail">Solo si vos lo confirmás</div>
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
                <div className="eyebrow">Más de un lugar</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Si atendés en más de un lugar, <em className="serif-it">una sola agenda.</em>
                </h2>
                <p className="lead">
                  Cargás tus sedes, presenciales u online, cada una con su horario, y alternás entre ver todas o una por una.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Sedes presenciales con dirección, o una sede online</CheckItem>
                  <CheckItem>Horario propio para cada sede</CheckItem>
                  <CheckItem>Vista “Todas” o “Por sede” cuando tenés dos o más sedes</CheckItem>
                  <CheckItem>Tipos de turno propios con duración y precio, desde el plan Profesional</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">SEDES</div>
                      <div className="nutri-mock-title">Agenda por sede</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Todas</div>
                      <div className="nutri-meal-detail">Ves los turnos de todas tus sedes juntos</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Por sede</div>
                      <div className="nutri-meal-detail">Filtrás la grilla por el lugar donde atendés</div>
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
                <div className="eyebrow">Recordatorios</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Recordatorios de turno, <em className="serif-it">sin escribir uno por uno.</em>
                </h2>
                <p className="lead">
                  Klia envía un recordatorio automático antes de cada turno, por email y, a los pacientes que dieron su consentimiento, por WhatsApp.
                </p>
                <ul className="nutri-list">
                  <CheckItem>El email incluye enlaces para confirmar o cancelar el turno</CheckItem>
                  <CheckItem>En las videollamadas, el recordatorio lleva el enlace de Meet</CheckItem>
                  <CheckItem>Podés desactivar el recordatorio desde Ajustes</CheckItem>
                  <CheckItem>El envío por WhatsApp tiene un cupo mensual según el plan</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">RECORDATORIO</div>
                      <div className="nutri-mock-title">Antes del turno</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Email al paciente</div>
                      <div className="nutri-meal-detail">Con enlaces para confirmar o cancelar</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">WhatsApp</div>
                      <div className="nutri-meal-detail">Solo con consentimiento del paciente</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Cómo empezar */}
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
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
                <h3>Cargá tus horarios</h3>
                <p>En Ajustes definís tus días y horarios de atención y, si querés, conectás Google Calendar.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Agendá tu primer turno</h3>
                <p>Elegís paciente, fecha, hora y modalidad, o armás una serie recurrente.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className="nutri-section" style={{ background: '#fff' }}>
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
                Una agenda ordenada, <em className="serif-it" style={{ color: 'var(--coral)' }}>más tiempo para tus pacientes.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis y armá tu agenda en minutos.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <AgendaCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</AgendaCta>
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
