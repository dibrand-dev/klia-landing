import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import OdontoCta from './OdontoCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconMic, IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'
// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Software para odontólogos: odontograma y agenda | Klia'
const DESCRIPTION = 'Software para odontólogos en Argentina: odontograma por piezas, historial por pieza, agenda, reservas online y cobros. 21 días gratis.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/odontologos/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia para odontólogos — Odontograma, agenda y cobros',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.klia.com.ar/odontologos' },
  openGraph: { url: 'https://www.klia.com.ar/odontologos', title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

const URL_PAGINA = 'https://www.klia.com.ar/odontologos'

function getFaqs(precios: string) {
  return [
    { q: '¿Qué registra Klia en una prestación odontológica?', a: 'Las piezas tratadas en el odontograma con numeración FDI, las caras (mesial, oclusal, distal, vestibular y lingual o palatina), la prestación realizada y el diagnóstico con código CIE-10.' },
    { q: '¿Qué prestaciones puedo registrar?', a: 'Obturación, endodoncia, exodoncia, limpieza o tartrectomía, sellador, corona y control.' },
    { q: '¿Puedo ver qué se le hizo antes a una pieza?', a: 'Sí. Al elegir una pieza, Klia muestra la última intervención registrada en ella, con la prestación y el mes y año.' },
    { q: '¿Cómo funciona el odontograma de Klia?', a: 'Es un selector de las piezas permanentes con numeración FDI, dividido en sus cuatro cuadrantes. Marcás las piezas tratadas en cada turno. No es un odontograma gráfico del estado dental y no arma presupuestos.' },
    { q: '¿Puedo imprimir o exportar la historia clínica?', a: 'Sí. La historia clínica se exporta e imprime con una fila por pieza tratada, con sus caras y la prestación.' },
    { q: '¿Puedo guardar radiografías y estudios del paciente?', a: 'Sí, en todos los planes. Subís archivos PDF, JPG o PNG a la ficha del paciente y se guardan en tu Google Drive.' },
    { q: '¿Mis pacientes pueden reservar turno online?', a: 'Sí. Klia te da una página de reservas con tu propio link, donde el paciente elige sede, servicio, día y horario disponible. Desde el plan Profesional podés cobrar el turno con tu cuenta de Mercado Pago.' },
    { q: '¿Puedo crear mis propios servicios?', a: 'Sí, desde el plan Profesional. Cada tipo de turno tiene su nombre, duración y precio, por ejemplo una limpieza o un control.' },
    { q: '¿Puedo atender en más de un consultorio?', a: 'Sí. Cargás cada sede con sus horarios y la agenda las diferencia. La cantidad de sedes depende del plan.' },
    { q: '¿Klia genera certificados de asistencia?', a: 'Sí, desde el plan Profesional. Se generan en PDF desde la solapa Informes de la ficha del paciente, con los datos del paciente.' },
    { q: '¿Puedo trabajar con una asistente en el consultorio?', a: 'Sí. Invitás a tu asistente y gestiona turnos, sin acceso a la historia clínica. Vos decidís si ve los cobros. Requiere el plan Premium.' },
    { q: '¿Cumple con la Ley 25.326 de protección de datos?', a: 'La base de datos de Klia está inscripta ante la AAIP según la Ley 25.326. Los datos viajan y se guardan cifrados.' },
    { q: '¿Cuánto cuesta Klia para odontólogos?', a: precios },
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

export default async function OdontologosPage() {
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
        audience: { '@type': 'Audience', audienceType: 'Odontólogos', geographicArea: { '@type': 'Country', name: 'Argentina' } },
        featureList: ['Odontograma por piezas FDI', 'Historial por pieza', 'Prestación y caras tratadas', 'Historia clínica digital exportable', 'Notas por voz', 'Página de reserva de turnos', 'Tipos de turno propios', 'Sedes', 'Certificados de asistencia', 'Resumen con IA antes de cada turno', 'Cobros'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Software para odontólogos', item: URL_PAGINA },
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
                <div className="eyebrow">Para odontólogos en Argentina</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Software para odontólogos: <em className="serif-it">cada pieza, en su historial.</em>
                </h1>
                <p className="lead">
                  Odontograma por piezas, caras y prestaciones, con el historial de cada pieza a la vista. Más agenda, reservas online y cobros en un solo lugar.
                </p>
                <div className="nutri-cta-row">
                  <OdontoCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</OdontoCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">PRESTACIÓN ODONTOLÓGICA</div>
                      <div className="nutri-mock-title">Hoy</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Pieza</div>
                      <div className="nutri-stat-value">36</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Caras</div>
                      <div className="nutri-stat-value">O · D</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Prestación</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Obturación</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Historial de la pieza</div>
                      <div className="nutri-meal-detail">Última intervención: Endodoncia · 03/2026</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Diagnóstico</div>
                      <div className="nutri-meal-detail">Código CIE-10 cargado en el turno</div>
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
                ¿Qué es Klia <em className="serif-it">para un odontólogo?</em>
              </h2>
              <p className="lead">
                Klia es un software de gestión de consultorio para odontólogos de Argentina. Reúne en una sola plataforma el odontograma por piezas con caras y prestaciones, el historial de cada pieza, la historia clínica, la agenda con recordatorios, la página de reservas online, los certificados de asistencia y los cobros.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Tu consultorio</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Del odontograma <em className="serif-it">a la prestación.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconChart /></div>
                <h3>Odontograma por piezas</h3>
                <p>Marcá las piezas tratadas en cada turno, con la numeración FDI de los cuatro cuadrantes.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Caras y prestación</h3>
                <p>Mesial, oclusal, distal, vestibular y lingual o palatina, con la prestación realizada.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconReceipt /></div>
                <h3>Historial por pieza</h3>
                <p>Al elegir una pieza ves su última intervención, con la prestación y el mes.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Diagnóstico CIE-10</h3>
                <p>Cargá el diagnóstico con su código en la misma prestación.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconMic /></div>
                <h3>Notas por voz</h3>
                <p>Dictá el procedimiento, los materiales y las indicaciones, sin tipear. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCheckSmall /></div>
                <h3>Atenciones del día con IA</h3>
                <p>Tus pacientes de hoy en orden y, antes de cada turno, un resumen con IA del estado anterior. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCalendarGreen /></div>
                <h3>Reservas online</h3>
                <p>Un link propio para que el paciente elija sede, servicio, día y horario disponible.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconCalendarGreen /></div>
                <h3>Tus propios servicios</h3>
                <p>Creá tipos de turno, cada uno con su duración y precio. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconShare /></div>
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
                <div className="eyebrow">Odontograma e historial</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Lo que se hizo en cada pieza, <em className="serif-it">a un clic.</em>
                </h2>
                <p className="lead">
                  Cargás las piezas, las caras y la prestación del turno, y Klia te muestra la última intervención registrada en cada pieza.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Selector de piezas permanentes con numeración FDI, por cuadrante</CheckItem>
                  <CheckItem>Caras: mesial, oclusal, distal, vestibular y lingual o palatina</CheckItem>
                  <CheckItem>Obturación, endodoncia, exodoncia, limpieza, sellador, corona y control</CheckItem>
                  <CheckItem>Historia clínica exportable e imprimible, con una fila por pieza tratada</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">NOTA DE TURNO</div>
                      <div className="nutri-mock-title">Prestación odontológica</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Piezas</div>
                      <div className="nutri-meal-detail">36</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Caras y prestación</div>
                      <div className="nutri-meal-detail">O · D · Obturación</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Indicaciones</div>
                      <div className="nutri-meal-detail">Procedimiento realizado, materiales y próximo turno</div>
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
                <div className="eyebrow">Estudios y certificados</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Radiografías y certificados <em className="serif-it">en la ficha del paciente.</em>
                </h2>
                <p className="lead">
                  Guardás los archivos del paciente en tu Google Drive y generás certificados de asistencia en PDF sin salir de Klia.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Archivos PDF, JPG o PNG en la ficha, guardados en tu Google Drive</CheckItem>
                  <CheckItem>Certificados de asistencia en PDF desde la solapa Informes</CheckItem>
                  <CheckItem>Ambas funciones desde el plan Profesional</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">FICHA DEL PACIENTE</div>
                      <div className="nutri-mock-title">Archivos e informes</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Archivos</div>
                      <div className="nutri-meal-detail">Radiografías y estudios en tu Drive</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Informes</div>
                      <div className="nutri-meal-detail">Certificado de asistencia en PDF</div>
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
                  <CheckItem>Turnos recurrentes semanales, quincenales o mensuales, y sobreturnos</CheckItem>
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
                      <div className="nutri-meal-detail">Dr. Martín Gómez</div>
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
            <div className="nutri-row reverse">
              <div className="nutri-col">
                <div className="eyebrow">Reservas online</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Página de reserva de turnos <em className="serif-it">para tus pacientes.</em>
                </h2>
                <p className="lead">
                  Compartís tu link y el paciente reserva solo, sin llamar al consultorio.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Tu propia página, para compartir por WhatsApp o redes</CheckItem>
                  <CheckItem>El paciente elige sede, servicio, día y horario disponible</CheckItem>
                  <CheckItem>Sin superposiciones: no ofrece los horarios ocupados</CheckItem>
                  <CheckItem>Cobro del turno con tu cuenta de Mercado Pago, desde el plan Profesional</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">TU PÁGINA DE RESERVAS</div>
                      <div className="nutri-mock-title">Dr. Martín Gómez</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Sede</div>
                      <div className="nutri-meal-detail">Consultorio Centro</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Servicio</div>
                      <div className="nutri-meal-detail">Limpieza dental · 40 min</div>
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
                Particulares y obras sociales <em className="serif-it">sin perder turnos.</em>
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
                <h3>Tu asistente, sin tu historia clínica</h3>
                <p>Si sumás una asistente para la agenda, no accede a la historia clínica. Disponible en el plan Premium.</p>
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
                <p>Registrate con tu email y elegí Odontología como especialidad.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">02</div>
                <h3>Cargá tu primer paciente</h3>
                <p>Sumá sus datos y la obra social.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Registrá tu primera prestación</h3>
                <p>Agendá el turno y marcá las piezas en el odontograma.</p>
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
                Lo que preguntan <em className="serif-it">los odontólogos.</em>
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
              <p className="nutri-cta-lead">Empezá con 21 días gratis y tené cada pieza al día.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <OdontoCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</OdontoCta>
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
