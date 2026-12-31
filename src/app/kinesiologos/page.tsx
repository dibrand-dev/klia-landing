import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import KineCta from './KineCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconMic, IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'
// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Software para kinesiólogos: agenda y planillas | Klia'
const DESCRIPTION = 'Software para kinesiólogos en Argentina: evaluación kinésica, turnos fijos, planillas de obras sociales y cobros. 21 días gratis.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/kinesiologos/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia para kinesiólogos — Evaluación, turnos y planillas',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.klia.com.ar/kinesiologos' },
  openGraph: { url: 'https://www.klia.com.ar/kinesiologos', title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

const URL_PAGINA = 'https://www.klia.com.ar/kinesiologos'

function getFaqs(precios: string) {
  return [
    { q: '¿Qué registra Klia en la evaluación kinésica?', a: 'Dolor en escala EVA, zona tratada y lado, rango de movimiento en grados, fuerza muscular con la escala de Daniels y número de sesión sobre el total.' },
    { q: '¿Puedo ver la evolución del paciente?', a: 'Sí. Al cargar una nota, Klia compara el dolor y el rango de movimiento con los del último registro.' },
    { q: '¿Para qué obras sociales genera planillas?', a: 'Klia tiene formatos para IOMA, Hospital Italiano, OMINT, OSPETELCO y Choferes de Camiones. Están disponibles desde el plan Profesional.' },
    { q: '¿Me avisa cuando vence una autorización?', a: 'Sí. Cargás el número y la vigencia de la autorización, la ficha la marca cuando está por vencer y te llega un aviso por email.' },
    { q: '¿Puedo atender dos pacientes en el mismo horario?', a: 'Sí. La agenda te avisa que el horario está ocupado y podés confirmar el turno como sobreturno.' },
    { q: '¿Mis pacientes pueden reservar turno online?', a: 'Sí. Klia te da una página de reservas con tu propio link, donde el paciente elige día y horario disponible. Desde el plan Profesional podés cobrar la sesión con tu cuenta de Mercado Pago.' },
    { q: '¿Puedo atender en más de un consultorio?', a: 'Sí. Cargás cada sede con sus horarios y la agenda las diferencia. La cantidad de sedes depende del plan.' },
    { q: '¿Puedo crear mis propios servicios?', a: 'Sí, desde el plan Profesional. Cada tipo de turno tiene su nombre, duración y precio.' },
    { q: '¿Qué es el resumen con IA de Atenciones del día?', a: 'Antes de cada sesión, Klia arma con inteligencia artificial un resumen del estado anterior del paciente y los pendientes. Está disponible desde el plan Profesional.' },
    { q: '¿Puedo guardar estudios y órdenes médicas?', a: 'Sí, en todos los planes. Subís archivos PDF, JPG o PNG a la ficha del paciente y se guardan en tu Google Drive.' },
    { q: '¿Cumple con la Ley 25.326 de protección de datos?', a: 'La base de datos de Klia está inscripta ante la AAIP según la Ley 25.326. Los datos viajan y se guardan cifrados.' },
    { q: '¿Cuánto cuesta Klia para kinesiólogos?', a: precios },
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

export default async function KinesiologosPage() {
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
        audience: { '@type': 'Audience', audienceType: 'Kinesiólogos', geographicArea: { '@type': 'Country', name: 'Argentina' } },
        featureList: ['Evaluación kinésica', 'Historia clínica digital', 'Notas de sesión por voz', 'Turnos recurrentes y sobreturnos', 'Página de reserva de turnos', 'Tipos de turno propios', 'Sedes', 'Resumen con IA antes de cada sesión', 'Control de autorizaciones', 'Planillas para obras sociales', 'Cobros'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Software para kinesiólogos', item: URL_PAGINA },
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
                <div className="eyebrow">Para kinesiólogos en Argentina</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Software para kinesiólogos: <em className="serif-it">menos planillas, más camilla.</em>
                </h1>
                <p className="lead">
                  Evaluación kinésica, turnos fijos, autorizaciones, planillas de obras sociales y cobros en un solo lugar. Pensado para tratamientos que se siguen sesión por sesión.
                </p>
                <div className="nutri-cta-row">
                  <KineCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</KineCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">PLAN DE TRATAMIENTO</div>
                      <div className="nutri-mock-title">Rodilla derecha</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Dolor (EVA)</div>
                      <div className="nutri-meal-detail">4/10 · en la sesión anterior, 6/10</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Flexión</div>
                      <div className="nutri-meal-detail">115° · en la sesión anterior, 100°</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Sesión 6 de 10</div>
                      <div className="nutri-meal-detail">Quedan 4 sesiones del tratamiento</div>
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
                ¿Qué es Klia <em className="serif-it">para un kinesiólogo?</em>
              </h2>
              <p className="lead">
                Klia es un software de gestión de consultorio para kinesiólogos y fisioterapeutas de Argentina. Reúne en una sola plataforma la evaluación kinésica, la historia clínica, la agenda de turnos recurrentes con recordatorios, la página de reservas online, el resumen con IA de cada paciente, el control de autorizaciones, las planillas para obras sociales y los cobros.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Tu consultorio</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                De la orden médica <em className="serif-it">a la planilla firmada.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconChart /></div>
                <h3>Evaluación kinésica</h3>
                <p>Dolor EVA, zona y lado, rango de movimiento y fuerza Daniels dentro de la misma nota de sesión.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconMic /></div>
                <h3>Notas por voz</h3>
                <p>Dictá técnicas, respuesta del paciente y ejercicios indicados, sin sentarte a tipear. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCalendarGreen /></div>
                <h3>Turnos fijos</h3>
                <p>Cargá la serie una vez, semanal, quincenal o mensual, y sumá sobreturnos cuando haga falta.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Autorizaciones a la vista</h3>
                <p>Número y vigencia en la ficha, con aviso antes del vencimiento.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconReceipt /></div>
                <h3>Planillas de obras sociales</h3>
                <p>Declarás las sesiones y generás el PDF en el formato de la obra social. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconWallet /></div>
                <h3>Cobros</h3>
                <p>La deuda de cada paciente a la vista, con aviso automático por email. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Atenciones del día con IA</h3>
                <p>Tus pacientes de hoy en orden y, antes de cada sesión, un resumen con IA de cómo venía el tratamiento. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCalendarGreen /></div>
                <h3>Tus propios servicios</h3>
                <p>Creá tipos de turno como RPG, drenaje o rehabilitación deportiva, cada uno con su duración y precio. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Sedes</h3>
                <p>Horarios y agenda por cada consultorio donde atendés. La cantidad de sedes depende del plan.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Evaluación y seguimiento</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Seguimiento kinésico, <em className="serif-it">con la sesión anterior al lado.</em>
                </h2>
                <p className="lead">
                  Cargás los valores del día y Klia los compara con el último registro. Ves si bajó el dolor, cuánto ganó de rango y cuántas sesiones quedan.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Dolor en escala EVA y comparación automática</CheckItem>
                  <CheckItem>Rango de movimiento en grados y fuerza con escala de Daniels</CheckItem>
                  <CheckItem>Sesión actual sobre el total indicado, con barra de avance</CheckItem>
                  <CheckItem>Historia clínica exportable e imprimible</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">NOTA DE SESIÓN</div>
                      <div className="nutri-mock-title">Evaluación kinésica</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Dolor</div>
                      <div className="nutri-stat-value">4<span className="nutri-stat-unit">/10</span></div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">ROM</div>
                      <div className="nutri-stat-value">115<span className="nutri-stat-unit">°</span></div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Daniels</div>
                      <div className="nutri-stat-value">4<span className="nutri-stat-unit"></span></div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Zona tratada</div>
                      <div className="nutri-meal-detail">Rodilla · Derecho</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Nota</div>
                      <div className="nutri-meal-detail">Movilidad y fortalecimiento de cuádriceps. Ejercicios indicados para casa.</div>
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
                <div className="eyebrow">Obras sociales</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Planillas de kinesiología <em className="serif-it">sin armarlas a mano.</em>
                </h2>
                <p className="lead">
                  Cargás las sesiones del mes y Klia arma el PDF con los datos del paciente, la autorización y las firmas escaneadas que correspondan.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Formatos para IOMA, Hospital Italiano, OMINT, OSPETELCO y Choferes de Camiones</CheckItem>
                  <CheckItem>Si la obra social exige firma a mano, la planilla sale lista para firmar en papel</CheckItem>
                  <CheckItem>Certificados de asistencia en PDF, desde el plan Profesional</CheckItem>
                  <CheckItem>Planillas desde el plan Profesional</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">PLANILLA DEL MES</div>
                      <div className="nutri-mock-title">Obra social</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Paciente y afiliado</div>
                      <div className="nutri-meal-detail">Datos tomados de la ficha</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">N.º de autorización</div>
                      <div className="nutri-meal-detail">El que cargaste para este tratamiento</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Sesiones declaradas</div>
                      <div className="nutri-meal-detail">Fecha y horario de cada asistencia</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Firmas</div>
                      <div className="nutri-meal-detail">Según lo que pide cada formato</div>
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
                  Agenda para kinesiólogos <em className="serif-it">con recordatorios automáticos.</em>
                </h2>
                <p className="lead">
                  Tu paciente recibe el recordatorio por email y WhatsApp y puede confirmar o cancelar desde ahí. Menos camillas vacías por olvidos.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Vistas por día, semana y mes</CheckItem>
                  <CheckItem>Sincronización con Google Calendar</CheckItem>
                  <CheckItem>Turnos recurrentes semanales, quincenales o mensuales</CheckItem>
                  <CheckItem>Recordatorios por WhatsApp con cupo mensual según el plan</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-phone">
                  <div className="nutri-phone-inner">
                    <div className="nutri-phone-eyebrow">RECORDATORIO · EJEMPLO</div>
                    <div className="nutri-phone-title">Tu sesión de mañana</div>
                    <div className="nutri-meal-row">
                      <div className="nutri-meal-icon"><IconCalendarGreen size={18} /></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="nutri-meal-row-name">Mañana, 10:30</div>
                        <div className="nutri-meal-row-status">Lic. Martín Gómez</div>
                      </div>
                    </div>
                    <div className="nutri-meal-row">
                      <div className="nutri-meal-icon"><IconCheckSmall size={18} /></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="nutri-meal-row-name">Confirmar turno</div>
                      </div>
                    </div>
                    <div className="nutri-meal-row pending">
                      <div className="nutri-meal-icon"><IconCalendarGreen size={18} /></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="nutri-meal-row-name">Cancelar turno</div>
                      </div>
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
                <div className="eyebrow">Reservas online</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Página de reserva de turnos <em className="serif-it">para tus pacientes.</em>
                </h2>
                <p className="lead">
                  Compartís tu link y el paciente reserva solo, sin llamarte en medio de una sesión.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Tu propia página, para compartir por WhatsApp o redes</CheckItem>
                  <CheckItem>El paciente elige sede, servicio, día y horario disponible</CheckItem>
                  <CheckItem>Sin superposiciones: no ofrece los horarios ocupados</CheckItem>
                  <CheckItem>Cobro de la sesión con tu cuenta de Mercado Pago, desde el plan Profesional</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">TU PÁGINA DE RESERVAS</div>
                      <div className="nutri-mock-title">Lic. Martín Gómez</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Sede</div>
                      <div className="nutri-meal-detail">Consultorio Belgrano</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Servicio</div>
                      <div className="nutri-meal-detail">Rehabilitación deportiva · 45 min</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Día y horario</div>
                      <div className="nutri-meal-detail">Martes, 10:30</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Pago</div>
                      <div className="nutri-meal-detail">Mercado Pago, directo a tu cuenta</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head">
              <div className="eyebrow">Cobros y facturación</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Particulares y obras sociales <em className="serif-it">sin perder sesiones.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconWallet /></div>
                <h3>Particulares</h3>
                <p>Pagos parciales, pagos a cuenta y cobro online con tu propia cuenta de Mercado Pago. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconReceipt /></div>
                <h3>Deuda por separado</h3>
                <p>Lo que deben los particulares y lo que corresponde a obras sociales, cada cosa en su lugar. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Aviso de deuda automático</h3>
                <p>Klia le escribe al paciente por vos. Desde el plan Profesional.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div className="nutri-head">
              <div className="eyebrow">Tus datos</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                La historia clínica <em className="serif-it">bien resguardada.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Tus pacientes son tuyos</h3>
                <p>Cada profesional accede únicamente a sus propios pacientes. Los datos viajan y se guardan cifrados.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconReceipt /></div>
                <h3>Marco legal argentino</h3>
                <p>Base de datos inscripta ante la AAIP, según la Ley 25.326 de Protección de Datos Personales.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCalendarGreen /></div>
                <h3>Tu asistente, sin tus notas</h3>
                <p>Si sumás una colaboradora para la agenda, no accede al historial clínico. Disponible en el plan Premium.</p>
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
                <p>Registrate con tu email y elegí Kinesiología como especialidad.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">02</div>
                <h3>Cargá tu primer paciente</h3>
                <p>Sumá sus datos, la obra social y la autorización.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Registrá tu primera sesión</h3>
                <p>Agendá el turno y completá la evaluación kinésica.</p>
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
                Lo que preguntan <em className="serif-it">los kinesiólogos.</em>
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
                Tu tiempo es para rehabilitar, <em className="serif-it" style={{ color: 'var(--coral)' }}>no para administrar.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis y tené cada tratamiento al día.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <KineCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</KineCta>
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
