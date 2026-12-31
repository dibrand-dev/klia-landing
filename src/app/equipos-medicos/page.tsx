import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import EquiposCta from './EquiposCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconMic, IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'
// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Software para equipos médicos y consultorios | Klia'
const DESCRIPTION = 'Software para equipos médicos en Argentina: agenda e historia clínica por profesional, asistentes con acceso limitado e interconsultas. 21 días gratis.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/equipos-medicos/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia para equipos médicos — Agenda, asistentes e interconsultas',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.klia.com.ar/equipos-medicos' },
  openGraph: { url: 'https://www.klia.com.ar/equipos-medicos', title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

const URL_PAGINA = 'https://www.klia.com.ar/equipos-medicos'

function getFaqs(precios: string) {
  return [
    { q: '¿Cómo funciona Klia en un equipo médico?', a: 'Cada profesional tiene su propia cuenta y su plan, con su agenda, sus pacientes y su historia clínica. Cada uno puede sumar asistentes y ver qué otros profesionales con Klia atienden a un mismo paciente.' },
    { q: '¿Hay una agenda única para todo el centro médico?', a: 'No. Hoy cada profesional administra su propia agenda desde su cuenta. Klia no ofrece una agenda ni una caja unificada del centro.' },
    { q: '¿Un profesional puede ver la historia clínica de otro?', a: 'No. Cada profesional accede únicamente a sus propios pacientes y a sus propias notas clínicas.' },
    { q: '¿Qué son las interconsultas?', a: 'En la ficha del paciente ves qué otros profesionales que usan Klia también lo atienden, con su especialidad y datos de contacto. Se identifica por el DNI y no muestra información clínica.' },
    { q: '¿Qué puede hacer una asistente o secretaria?', a: 'Gestiona la agenda del profesional que la invitó: da, mueve y cancela turnos. No accede a la historia clínica y vos decidís si ve los cobros. Requiere el plan Premium.' },
    { q: '¿Una misma secretaria puede manejar las agendas de varios profesionales?', a: 'Hoy no con una sola cuenta: cada acceso de asistente queda asociado a un profesional y a un email.' },
    { q: '¿Sirve para especialidades distintas dentro del mismo equipo?', a: 'Sí. Cada profesional elige su especialidad y Klia adapta la terminología, por ejemplo consulta o sesión.' },
    { q: '¿Mis pacientes pueden reservar turno online?', a: 'Sí. Cada profesional tiene su página de reservas con su propio link. Desde el plan Profesional puede cobrar el turno con su cuenta de Mercado Pago.' },
    { q: '¿Cumple con la Ley 25.326 de protección de datos?', a: 'La base de datos de Klia está inscripta ante la AAIP según la Ley 25.326. Los datos viajan y se guardan cifrados.' },
    { q: '¿Cuánto cuesta Klia para un equipo?', a: precios },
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

export default async function EquiposMedicosPage() {
  const planes = await getPlanes()
  const detalle = planes
    ?.map((p) => `${p.nombre} $${p.precio_mensual.toLocaleString('es-AR')}`)
    .join(', ')
  const faqs = getFaqs(
    detalle
      ? `Cada profesional contrata su propio plan. Los planes mensuales en pesos son: ${detalle}. Hay 21 días de prueba gratis, sin tarjeta.`
      : 'Cada profesional contrata su propio plan; los vigentes están en la página de precios. Hay 21 días de prueba gratis, sin tarjeta.'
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
        audience: { '@type': 'Audience', audienceType: 'Equipos médicos y consultorios compartidos', geographicArea: { '@type': 'Country', name: 'Argentina' } },
        featureList: ['Agenda por profesional', 'Historia clínica digital por profesional', 'Asistentes con acceso limitado', 'Interconsultas', 'Sedes', 'Página de reserva de turnos', 'Recordatorios por email y WhatsApp', 'Notas por voz', 'Cobros'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Software para equipos médicos', item: URL_PAGINA },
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
                <div className="eyebrow">Para equipos médicos en Argentina</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Software para equipos médicos: <em className="serif-it">cada profesional en orden.</em>
                </h1>
                <p className="lead">
                  Agenda e historia clínica propias para cada profesional, asistentes con acceso limitado e interconsultas entre quienes atienden al mismo paciente.
                </p>
                <div className="nutri-cta-row">
                  <EquiposCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</EquiposCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">FICHA DEL PACIENTE</div>
                      <div className="nutri-mock-title">Interconsultas</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Dra. Laura Méndez</div>
                      <div className="nutri-meal-detail">Cardiología · teléfono y email</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Lic. Martín Gómez</div>
                      <div className="nutri-meal-detail">Kinesiología · teléfono y email</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Información clínica</div>
                      <div className="nutri-meal-detail">Cada profesional ve solo la propia</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Qué es Klia */}
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head tight" style={{ marginBottom: 0 }}>
              <div className="eyebrow">En pocas palabras</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                ¿Qué es Klia <em className="serif-it">para un equipo médico?</em>
              </h2>
              <p className="lead">
                Klia es un software de gestión de consultorio para profesionales de la salud de Argentina que trabajan en equipo o comparten consultorio. Cada profesional tiene su cuenta con agenda, historia clínica, recordatorios, reservas online y cobros, puede sumar asistentes y ve con quién comparte pacientes.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">El equipo</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Trabajan juntos, <em className="serif-it">cada uno con lo suyo.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCalendarGreen /></div>
                <h3>Agenda por profesional</h3>
                <p>Cada uno maneja sus horarios, sus turnos recurrentes y sus sobreturnos.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Historia clínica propia</h3>
                <p>Las notas clínicas de cada profesional son visibles solo para quien las escribe.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Interconsultas</h3>
                <p>Sabés qué otros profesionales con Klia atienden a tu paciente y cómo contactarlos.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconChart /></div>
                <h3>Asistentes</h3>
                <p>Delegá la agenda sin abrir la historia clínica. Plan Premium.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconReceipt /></div>
                <h3>Sedes</h3>
                <p>Horarios y agenda por cada consultorio donde atiende el profesional. La cantidad depende del plan.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconMic /></div>
                <h3>Notas por voz</h3>
                <p>Cada profesional dicta su evolución sin tipear. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCalendarGreen /></div>
                <h3>Reservas online</h3>
                <p>Un link por profesional para que el paciente elija día y horario disponible.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconWallet /></div>
                <h3>Cobros</h3>
                <p>Cada profesional cobra en su propia cuenta de Mercado Pago. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconCheckSmall /></div>
                <h3>Atenciones del día con IA</h3>
                <p>Un resumen con IA antes de cada paciente. Desde el plan Profesional.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Asistentes</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  La agenda delegada, <em className="serif-it">la historia clínica no.</em>
                </h2>
                <p className="lead">
                  Invitás a tu asistente o secretaria por email y entra con su propio usuario, con permisos acotados.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Da, mueve y cancela turnos de tu agenda</CheckItem>
                  <CheckItem>No accede a la historia clínica</CheckItem>
                  <CheckItem>Vos decidís si ve los cobros</CheckItem>
                  <CheckItem>Podés desactivar su acceso cuando quieras</CheckItem>
                  <CheckItem>Disponible en el plan Premium</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">AJUSTES</div>
                      <div className="nutri-mock-title">Asistentes</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Agenda</div>
                      <div className="nutri-meal-detail">Puede dar, mover y cancelar turnos</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Historia clínica</div>
                      <div className="nutri-meal-detail">Sin acceso</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Cobros</div>
                      <div className="nutri-meal-detail">Lo decidís vos</div>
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
                <div className="eyebrow">Interconsultas</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  El mismo paciente, <em className="serif-it">varios profesionales.</em>
                </h2>
                <p className="lead">
                  Cuando otro profesional que usa Klia atiende a un paciente con el mismo DNI, lo ves en la ficha y podés contactarlo.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Nombre, especialidad, teléfono y email del colega</CheckItem>
                  <CheckItem>Sin datos clínicos: cada historia queda con su autor</CheckItem>
                  <CheckItem>Útil entre colegas de un mismo consultorio o de distintos lugares</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">FICHA DEL PACIENTE</div>
                      <div className="nutri-mock-title">También lo atiende</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Dra. Laura Méndez</div>
                      <div className="nutri-meal-detail">Cardiología</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Contacto</div>
                      <div className="nutri-meal-detail">Teléfono y email</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Historia clínica</div>
                      <div className="nutri-meal-detail">No se comparte</div>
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
                <div className="eyebrow">Turnos</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Menos ausencias <em className="serif-it">con recordatorios automáticos.</em>
                </h2>
                <p className="lead">
                  El paciente recibe el recordatorio por email y WhatsApp y puede confirmar o cancelar desde ahí.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Vistas por día, semana y mes</CheckItem>
                  <CheckItem>Sincronización con Google Calendar</CheckItem>
                  <CheckItem>Turnos recurrentes semanales, quincenales o mensuales</CheckItem>
                  <CheckItem>Recordatorios por WhatsApp con cupo mensual según el plan</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">RECORDATORIO</div>
                      <div className="nutri-mock-title">Tu turno de mañana</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Mañana, 10:30</div>
                      <div className="nutri-meal-detail">Dra. Laura Méndez</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Respuesta del paciente</div>
                      <div className="nutri-meal-detail">Confirmar o cancelar desde el mensaje</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div className="nutri-head">
              <div className="eyebrow">Tus datos</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                La información de cada paciente, <em className="serif-it">bien resguardada.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Acceso por profesional</h3>
                <p>Cada cuenta accede únicamente a sus propios pacientes. Los datos viajan y se guardan cifrados.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconReceipt /></div>
                <h3>Marco legal argentino</h3>
                <p>Base de datos inscripta ante la AAIP, según la Ley 25.326 de Protección de Datos Personales.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconShare /></div>
                <h3>Qué se comparte</h3>
                <p>En las interconsultas solo se ven los datos de contacto profesional, nunca las notas.</p>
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
                <p>Cada profesional se registra con su email y elige su especialidad.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">02</div>
                <h3>Cargá tu primer paciente</h3>
                <p>Sumá sus datos con el DNI, así aparecen las interconsultas.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Sumá a tu asistente</h3>
                <p>Invitala desde Ajustes para que maneje tu agenda.</p>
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
                Lo que preguntan <em className="serif-it">los equipos médicos.</em>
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
                El tiempo del equipo es para atender, <em className="serif-it" style={{ color: 'var(--coral)' }}>no para administrar.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis, cada profesional con su cuenta.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <EquiposCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</EquiposCta>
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
