import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import AtencionesCta from './AtencionesCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'
// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Atenciones del Día: resumen con IA antes de cada turno | Klia'
const DESCRIPTION = 'Atenciones del Día de Klia: los turnos de hoy en orden, el estado de cada paciente y un resumen clínico con IA adaptado a tu especialidad, antes de cada turno.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/atenciones-del-dia/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia Atenciones del Día — Resumen clínico con IA antes de cada turno',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.klia.com.ar/atenciones-del-dia' },
  openGraph: { url: 'https://www.klia.com.ar/atenciones-del-dia', title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

const URL_PAGINA = 'https://www.klia.com.ar/atenciones-del-dia'

function getFaqs(precios: string) {
  return [
    { q: '¿Qué es Atenciones del Día en Klia?', a: 'Es el módulo que muestra los turnos de hoy en orden cronológico, con el estado de cada atención, y permite generar un resumen clínico con IA antes de cada turno.' },
    { q: '¿Qué estados tiene cada atención?', a: 'En espera, en consultorio y atendido. Los turnos también pueden figurar como confirmados o ausentes. Cambiás el estado con un botón en la misma fila.' },
    { q: '¿Qué incluye el resumen con IA?', a: 'Tres secciones: último estado clínico del paciente, alertas de medicación e interconsultas activas, y un foco sugerido para el turno de hoy con dos o tres preguntas o acciones.' },
    { q: '¿De dónde saca la información la IA?', a: 'De las últimas cinco notas clínicas del paciente, su medicación actual, sus interconsultas activas, el diagnóstico, la modalidad de tratamiento y la fecha de inicio.' },
    { q: '¿Se adapta a mi especialidad?', a: 'Sí. El resumen usa la especialidad de tu perfil para adaptar el lenguaje y el foco clínico, por ejemplo el hilo terapéutico en psicología o la evolución de parámetros en una especialidad médica.' },
    { q: '¿Qué modelo de IA usa?', a: 'Klia usa Google Gemini. Para armar el resumen se envían a Gemini las notas, la medicación y las interconsultas del paciente.' },
    { q: '¿El resumen reemplaza mi criterio clínico?', a: 'No. Es una herramienta de apoyo para preparar el turno. La decisión clínica siempre corresponde al profesional.' },
    { q: '¿Se genera un resumen nuevo cada vez que lo abro?', a: 'No. El resumen se genera una sola vez por turno y queda guardado en la ficha. Las veces siguientes se muestra el guardado, sin volver a generarlo.' },
    { q: '¿Puedo filtrar los turnos del día?', a: 'Sí. Podés ver todos, solo los pendientes o solo los atendidos, y buscar por nombre de paciente. Arriba ves los totales: confirmados, en espera, en consultorio, atendidos y ausentes.' },
    { q: '¿Me avisa si la autorización de la obra social venció?', a: 'Sí. Junto al nombre del paciente aparece una alerta cuando la autorización de su obra social está vencida o por vencer.' },
    { q: '¿Puedo tomar la nota del turno desde ahí?', a: 'Sí. Desde el resumen abrís la ficha completa del paciente o cargás la nota de hoy, sin salir del módulo.' },
    { q: '¿En qué plan está incluido?', a: 'Atenciones del Día está disponible desde el plan Profesional.' },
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

export default async function AtencionesDelDiaPage() {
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
        featureList: ['Turnos del día en orden cronológico', 'Estados de atención: en espera, en consultorio, atendido', 'Resumen clínico con IA antes de cada turno', 'Adaptación del resumen a la especialidad', 'Alertas de medicación e interconsultas', 'Filtros y búsqueda por paciente', 'Alerta de autorización de obra social'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Atenciones del Día', item: URL_PAGINA },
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
                <div className="eyebrow">Módulo Atenciones del Día</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Atenciones del Día: <em className="serif-it">tu sala de espera, con el resumen listo.</em>
                </h1>
                <p className="lead">
                  Los turnos de hoy en orden, el estado de cada paciente y un resumen clínico con IA antes de cada turno, adaptado a tu especialidad.
                </p>
                <div className="nutri-cta-row">
                  <AtencionesCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</AtencionesCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito. Desde el plan Profesional.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">ATENCIONES DEL DÍA</div>
                      <div className="nutri-mock-title">Hoy</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">En espera</div>
                      <div className="nutri-stat-value">2</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">En consultorio</div>
                      <div className="nutri-stat-value">1</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Atendidos</div>
                      <div className="nutri-stat-value">4</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">10:30 · Paciente A.</div>
                      <div className="nutri-meal-detail">En consultorio · Resumen IA guardado</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">11:15 · Paciente B.</div>
                      <div className="nutri-meal-detail">En espera · Resumen IA para generar</div>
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
                ¿Qué es <em className="serif-it">Atenciones del Día?</em>
              </h2>
              <p className="lead">
                Atenciones del Día es el módulo de Klia que ordena la jornada del profesional. Muestra los turnos de hoy con el estado de cada atención y genera, con inteligencia artificial, un resumen clínico del paciente antes de cada turno: último estado, medicación e interconsultas activas, y un foco sugerido para empezar. Está disponible desde el plan Profesional.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Tu jornada</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Todo el día, <em className="serif-it">en una sola pantalla.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCalendarGreen /></div>
                <h3>Turnos de hoy en orden</h3>
                <p>Cada turno con su hora, el paciente, la edad, la obra social, el tipo de turno y si es virtual o presencial.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Estado de cada atención</h3>
                <p>Pasá al paciente de en espera a en consultorio y a atendido con un botón en la misma fila.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconChart /></div>
                <h3>Totales del día</h3>
                <p>Arriba ves el total y cuántos están confirmados, en espera, en consultorio, atendidos o ausentes.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Resumen clínico con IA</h3>
                <p>Un resumen del paciente antes de cada turno, que se genera con un clic. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconReceipt /></div>
                <h3>Filtros y búsqueda</h3>
                <p>Mirá todos los turnos, solo los pendientes o solo los atendidos, y buscá por nombre de paciente.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconWallet /></div>
                <h3>Autorización de obra social</h3>
                <p>Una alerta junto al nombre cuando la autorización del paciente está vencida o por vencer.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconShare /></div>
                <h3>De la fila a la ficha</h3>
                <p>Abrí la ficha completa del paciente o cargá la nota de hoy desde el mismo panel.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Resumen con IA</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Llegá al turno <em className="serif-it">sabiendo dónde quedaron.</em>
                </h2>
                <p className="lead">
                  Con un clic, Klia arma el resumen del paciente a partir de su historia clínica y lo ordena en tres secciones.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Último estado clínico y pendientes del paciente</CheckItem>
                  <CheckItem>Alertas de medicación e interconsultas activas</CheckItem>
                  <CheckItem>Foco sugerido para hoy, con dos o tres preguntas o acciones</CheckItem>
                  <CheckItem>Se adapta al lenguaje y al foco de tu especialidad</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">RESUMEN CON IA</div>
                      <div className="nutri-mock-title">Antes del turno</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Último estado clínico</div>
                      <div className="nutri-meal-detail">Síntesis del estado anterior y pendientes</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Medicación e interconsultas</div>
                      <div className="nutri-meal-detail">Fármacos actuales y estudios o derivaciones activas</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Foco sugerido para hoy</div>
                      <div className="nutri-meal-detail">Preguntas o acciones para abrir el turno</div>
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
                <div className="eyebrow">Qué usa la IA</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Se apoya en lo que <em className="serif-it">ya cargaste.</em>
                </h2>
                <p className="lead">
                  El resumen se arma con la información de la ficha del paciente. Cuanto más completa está, más útil es.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Las últimas cinco notas clínicas</CheckItem>
                  <CheckItem>Medicación actual e interconsultas activas</CheckItem>
                  <CheckItem>Diagnóstico, modalidad de tratamiento e inicio del tratamiento</CheckItem>
                  <CheckItem>Si el paciente no tiene notas, medicación o interconsultas cargadas, el resumen parte de lo que haya</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">FICHA DEL PACIENTE</div>
                      <div className="nutri-mock-title">Fuentes del resumen</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Notas clínicas</div>
                      <div className="nutri-meal-detail">Las últimas cinco</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Medicación e interconsultas</div>
                      <div className="nutri-meal-detail">Las activas</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Diagnóstico y tratamiento</div>
                      <div className="nutri-meal-detail">Código, modalidad e inicio</div>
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
                <div className="eyebrow">Una vez por turno</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  El resumen queda guardado <em className="serif-it">en la ficha.</em>
                </h2>
                <p className="lead">
                  Se genera una sola vez por turno. Después se vuelve a mostrar el guardado, sin esperar ni volver a generarlo.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Un indicador marca los turnos que ya tienen resumen</CheckItem>
                  <CheckItem>Es una herramienta de apoyo: la decisión clínica es del profesional</CheckItem>
                  <CheckItem>Funciona con el motor Gemini de Google</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">TURNO</div>
                      <div className="nutri-mock-title">Resumen guardado</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Estado</div>
                      <div className="nutri-meal-detail">Resumen guardado en la ficha</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Próxima vez</div>
                      <div className="nutri-meal-detail">Se muestra al instante, sin regenerar</div>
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
              <div className="eyebrow">Para tu especialidad</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Lo usan profesionales de <em className="serif-it">distintas especialidades.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCheckSmall /></div>
                <h3>Psicólogos y kinesiólogos</h3>
                <p>Retomá el hilo del tratamiento antes de cada turno. Mirá la landing para <a href="/psicologos" style={{ color: "var(--klia)", textDecoration: "underline" }}>psicólogos</a> o para <a href="/kinesiologos" style={{ color: "var(--klia)", textDecoration: "underline" }}>kinesiólogos</a>.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Nutricionistas y odontólogos</h3>
                <p>Prepará cada turno con el último estado del paciente. Mirá la landing para <a href="/nutricionistas" style={{ color: "var(--klia)", textDecoration: "underline" }}>nutricionistas</a> o para <a href="/odontologos" style={{ color: "var(--klia)", textDecoration: "underline" }}>odontólogos</a>.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Oftalmólogos y equipos médicos</h3>
                <p>Cada profesional ve su propia jornada. Mirá la landing para <a href="/oftalmologos" style={{ color: "var(--klia)", textDecoration: "underline" }}>oftalmólogos</a> o para <a href="/equipos-medicos" style={{ color: "var(--klia)", textDecoration: "underline" }}>equipos médicos</a>.</p>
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
                <h3>Cargá tu primer paciente</h3>
                <p>Sumá sus datos y una nota clínica.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Abrí Atenciones del Día</h3>
                <p>Agendá un turno para hoy y generá el resumen con IA.</p>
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
              <p className="nutri-cta-lead">Empezá con 21 días gratis y llegá a cada turno con el resumen listo.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <AtencionesCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</AtencionesCta>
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
