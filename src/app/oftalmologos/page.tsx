import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import OftaCta from './OftaCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconMic, IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'
// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Software para oftalmólogos: historia clínica y refracción | Klia'
const DESCRIPTION = 'Software para oftalmólogos en Argentina: examen oftalmológico, PIO corregida, refracción, agenda y reservas online. 21 días gratis.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/oftalmologos/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia para oftalmólogos — Examen oftalmológico, refracción y agenda',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.klia.com.ar/oftalmologos' },
  openGraph: { url: 'https://www.klia.com.ar/oftalmologos', title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

const URL_PAGINA = 'https://www.klia.com.ar/oftalmologos'

function getFaqs(precios: string) {
  return [
    { q: '¿Qué registra Klia en el examen oftalmológico?', a: 'Agudeza visual de cada ojo con la escala de Snellen, sin y con corrección, presión intraocular, paquimetría, refracción (esfera, cilindro, eje y adición), biomicroscopía, fondo de ojo y diagnósticos con código CIE-10.' },
    { q: '¿Klia calcula la PIO corregida por paquimetría?', a: 'Sí. Aplica la corrección lineal de Ehlers: 0,71 mmHg cada 10 µm respecto de 545 µm. Es una estimación orientativa y no reemplaza la medición con tonómetro de Goldmann.' },
    { q: '¿Qué es el equivalente esférico y cómo lo calcula?', a: 'Es la suma de la esfera y la mitad del cilindro. Klia lo calcula con los valores de refracción cargados y lo redondea al cuarto de dioptría.' },
    { q: '¿Puedo comparar con la consulta anterior?', a: 'Sí. Al cargar el examen, Klia muestra la agudeza visual con corrección y la PIO de la consulta anterior junto a los valores de hoy.' },
    { q: '¿Se guardan las recetas de lentes del paciente?', a: 'Sí. La pestaña Refracción conserva el historial de recetas de cada paciente, con ambos ojos y agudeza visual. Las anteriores quedan como registro histórico y los cambios se cargan como una receta nueva.' },
    { q: '¿Puedo imprimir o exportar la historia clínica?', a: 'Sí. La historia clínica se exporta e imprime con el examen oftalmológico incluido.' },
    { q: '¿Mis pacientes pueden reservar turno online?', a: 'Sí. Klia te da una página de reservas con tu propio link, donde el paciente elige sede, servicio, día y horario disponible. Desde el plan Profesional podés cobrar la consulta con tu cuenta de Mercado Pago.' },
    { q: '¿Puedo atender en más de un consultorio o clínica?', a: 'Sí. Cargás cada sede con sus horarios y la agenda las diferencia. La cantidad de sedes depende del plan.' },
    { q: '¿Puedo crear mis propios servicios?', a: 'Sí, desde el plan Profesional. Cada tipo de turno tiene su nombre, duración y precio.' },
    { q: '¿Qué es el resumen con IA de Atenciones del día?', a: 'Antes de cada consulta, Klia arma con inteligencia artificial un resumen del estado anterior del paciente. Está disponible desde el plan Profesional.' },
    { q: '¿Puedo guardar estudios del paciente?', a: 'Sí, en todos los planes. Subís archivos PDF, JPG o PNG a la ficha del paciente, por ejemplo campimetrías u OCT, y se guardan en tu Google Drive.' },
    { q: '¿Cumple con la Ley 25.326 de protección de datos?', a: 'La base de datos de Klia está inscripta ante la AAIP según la Ley 25.326. Los datos viajan y se guardan cifrados.' },
    { q: '¿Cuánto cuesta Klia para oftalmólogos?', a: precios },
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

export default async function OftalmologosPage() {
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
        audience: { '@type': 'Audience', audienceType: 'Oftalmólogos', geographicArea: { '@type': 'Country', name: 'Argentina' } },
        featureList: ['Examen oftalmológico', 'PIO corregida por paquimetría', 'Refracción y recetas', 'Biomicroscopía y fondo de ojo', 'Historia clínica digital', 'Notas de consulta por voz', 'Página de reserva de turnos', 'Tipos de turno propios', 'Sedes', 'Resumen con IA antes de cada consulta', 'Cobros'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Software para oftalmólogos', item: URL_PAGINA },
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
                <div className="eyebrow">Para oftalmólogos en Argentina</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Software para oftalmólogos: <em className="serif-it">cada examen, a la vista.</em>
                </h1>
                <p className="lead">
                  Agudeza visual, PIO, paquimetría, refracción y fondo de ojo en la misma consulta, con la comparación contra la visita anterior. Más agenda, reservas online y cobros en un solo lugar.
                </p>
                <div className="nutri-cta-row">
                  <OftaCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</OftaCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">EXAMEN OFTALMOLÓGICO</div>
                      <div className="nutri-mock-title">Ojo derecho</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">PIO</div>
                      <div className="nutri-stat-value">16<span className="nutri-stat-unit"> mmHg</span></div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Paquimetría</div>
                      <div className="nutri-stat-value">520<span className="nutri-stat-unit"> µm</span></div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">PIO corregida</div>
                      <div className="nutri-stat-value">17,8<span className="nutri-stat-unit"> mmHg</span></div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Agudeza visual (Snellen)</div>
                      <div className="nutri-meal-detail">Sin corrección 20/40 · con corrección 20/20</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Equivalente esférico</div>
                      <div className="nutri-meal-detail">−2,50 D</div>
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
                ¿Qué es Klia <em className="serif-it">para un oftalmólogo?</em>
              </h2>
              <p className="lead">
                Klia es un software de gestión de consultorio para oftalmólogos de Argentina. Reúne en una sola plataforma el examen oftalmológico con agudeza visual, presión intraocular, paquimetría y refracción, el historial de recetas, la historia clínica, la agenda con recordatorios, la página de reservas online, el resumen con IA de cada paciente y los cobros.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Tu consultorio</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                De la agudeza visual <em className="serif-it">a la receta.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconChart /></div>
                <h3>Examen oftalmológico</h3>
                <p>Agudeza visual de cada ojo sin y con corrección, presión intraocular y paquimetría dentro de la misma consulta.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>PIO corregida</h3>
                <p>Klia estima la PIO corregida por paquimetría con la fórmula de Ehlers y la clasifica como baja, normal o elevada.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconReceipt /></div>
                <h3>Refracción y recetas</h3>
                <p>Esfera, cilindro, eje, adición y agudeza visual de ambos ojos, con el historial de recetas del paciente.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Biomicroscopía y fondo de ojo</h3>
                <p>Campos de texto para el segmento anterior y el fondo de ojo, y diagnósticos con código CIE-10.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconMic /></div>
                <h3>Notas por voz</h3>
                <p>Dictá la evolución de la consulta, sin tipear. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCheckSmall /></div>
                <h3>Atenciones del día con IA</h3>
                <p>Tus pacientes de hoy en orden y, antes de cada consulta, un resumen con IA del estado anterior. Desde el plan Profesional.</p>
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
                <p>Horarios y agenda por cada consultorio o clínica donde atendés. La cantidad de sedes depende del plan.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Examen y seguimiento</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Compará con la consulta anterior, <em className="serif-it">sin buscar en la ficha.</em>
                </h2>
                <p className="lead">
                  Cargás los valores del día y Klia muestra la agudeza visual con corrección y la PIO de la visita anterior, junto con el equivalente esférico.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Agudeza visual de Snellen, sin y con corrección, por ojo</CheckItem>
                  <CheckItem>PIO medida, paquimetría y PIO corregida por Ehlers, con aviso de valor bajo, normal o elevado</CheckItem>
                  <CheckItem>Equivalente esférico calculado con esfera y cilindro</CheckItem>
                  <CheckItem>Historia clínica exportable e imprimible con el examen incluido</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">NOTA DE CONSULTA</div>
                      <div className="nutri-mock-title">Examen oftalmológico</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Biomicroscopía</div>
                      <div className="nutri-meal-detail">Párpados, conjuntiva, córnea, cámara anterior, cristalino</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Fondo de ojo</div>
                      <div className="nutri-meal-detail">Papila, mácula, vasos, periferia</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Diagnóstico</div>
                      <div className="nutri-meal-detail">Código CIE-10 cargado en la consulta</div>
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
                <div className="eyebrow">Refracción</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  El historial de recetas <em className="serif-it">de cada paciente.</em>
                </h2>
                <p className="lead">
                  Cada paciente tiene una pestaña de Refracción con sus recetas ordenadas por fecha, para ver cómo evolucionó su graduación.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Esfera, cilindro, eje, adición y agudeza visual por ojo, OD y OI</CheckItem>
                  <CheckItem>Receta nueva en cada cambio: las anteriores quedan como registro histórico</CheckItem>
                  <CheckItem>Pestaña disponible automáticamente al elegir Oftalmología como especialidad</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">REFRACCIÓN</div>
                      <div className="nutri-mock-title">Receta del paciente</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">OD</div>
                      <div className="nutri-meal-detail">Esfera −2,00 · Cilindro −1,00 · Eje 90°</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">OI</div>
                      <div className="nutri-meal-detail">Esfera −1,75 · Cilindro −0,50 · Eje 85°</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Adición</div>
                      <div className="nutri-meal-detail">Según cada receta cargada</div>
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
                      <div className="nutri-mock-title">Tu consulta de mañana</div>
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
                  <CheckItem>Cobro de la consulta con tu cuenta de Mercado Pago, desde el plan Profesional</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">TU PÁGINA DE RESERVAS</div>
                      <div className="nutri-mock-title">Dra. Laura Méndez</div>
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
                      <div className="nutri-meal-detail">Control oftalmológico · 30 min</div>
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
                Particulares y obras sociales <em className="serif-it">sin perder consultas.</em>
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
                <p>Registrate con tu email y elegí Oftalmología como especialidad.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">02</div>
                <h3>Cargá tu primer paciente</h3>
                <p>Sumá sus datos y la obra social.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Registrá tu primera consulta</h3>
                <p>Agendá el turno y completá el examen oftalmológico.</p>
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
                Lo que preguntan <em className="serif-it">los oftalmólogos.</em>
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
                Tu tiempo es para cuidar la visión, <em className="serif-it" style={{ color: 'var(--coral)' }}>no para administrar.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis y tené cada examen al día.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <OftaCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</OftaCta>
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
