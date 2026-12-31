import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import HistoriaCta from './HistoriaCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'

// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Historia clínica digital para profesionales de la salud | Klia'
const DESCRIPTION = 'Historia clínica digital con notas por turno, módulo propio por especialidad, notas de voz, archivos en tu Google Drive e impresión de la historia completa. 21 días gratis.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/historia-clinica/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia Historia clínica — Toda la evolución del paciente, en un solo lugar',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

const URL_PAGINA = 'https://www.klia.com.ar/historia-clinica'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PAGINA },
  openGraph: { url: URL_PAGINA, title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

function getFaqs(precios: string) {
  return [
    { q: '¿Qué incluye la historia clínica de Klia?', a: 'En la ficha de cada paciente reúne sus notas clínicas, los registros propios de tu especialidad, los archivos que adjuntás y los informes que generás. Podés imprimir toda la historia desde el historial del paciente.' },
    { q: '¿Qué es el módulo de cada especialidad?', a: 'Es un bloque de campos propios que aparece al escribir una nota. Por ejemplo, signos vitales en Clínica Médica, escalas PHQ-9 y GAD-7 en Psicología, dolor y rango de movimiento en Kinesiología, refracción y presión intraocular en Oftalmología, pliegues y perímetros en Nutrición, y prestaciones en Odontología.' },
    { q: '¿Las notas se guardan mientras escribo?', a: 'Sí. Klia guarda la nota como borrador mientras escribís, y al volver a abrirla retomás donde la dejaste. Los borradores no se incluyen en la versión de impresión.' },
    { q: '¿Puedo dictar la nota por voz?', a: 'Sí. Grabás la nota y Klia la transcribe con IA, en español, al editor de texto. Podés sumarla al texto existente o reemplazarlo, y revisarla antes de guardar. Las notas de voz están disponibles desde el plan Profesional.' },
    { q: '¿Puedo editar o eliminar una nota ya guardada?', a: 'Sí. Podés editar el contenido de una nota guardada y también eliminarla; para eliminar, Klia pide una confirmación.' },
    { q: '¿Puedo imprimir la historia clínica de un paciente?', a: 'Sí. Desde el historial del paciente abrís la versión de impresión, con tu nombre y matrícula, los datos del paciente y la evolución, y la imprimís desde el navegador.' },
    { q: '¿Dónde se guardan los estudios y archivos del paciente?', a: 'En tu propio Google Drive. Conectás tu cuenta de Google y adjuntás los archivos desde la ficha del paciente, organizados en laboratorio, imágenes, documentos y otros. Está incluida en todos los planes.' },
    { q: '¿Mi secretaria puede ver la historia clínica?', a: 'No. Las asistentes, disponibles en el plan Premium, gestionan los turnos y los cobros, pero no tienen acceso al historial clínico de los pacientes.' },
    { q: '¿Qué pasa con la privacidad de los datos de salud?', a: 'Klia trata los datos de salud conforme a la Ley 25.326 de Protección de Datos Personales y cada profesional accede solo a sus propios pacientes. Podés leer la política completa en la página de privacidad.' },
    { q: '¿Puedo saber si otro profesional atiende al mismo paciente?', a: 'Sí, en la solapa Interconsultas, si el paciente tiene DNI registrado. Ves qué otros profesionales de Klia lo atienden, con su nombre y su especialidad, pero no el contenido de su historia.' },
    { q: '¿Puedo armar informes para obras sociales con mis notas?', a: 'Sí. Con las notas del período, Klia genera un borrador de informe que revisás, editás y firmás. Está disponible desde el plan Profesional, y lo detallamos en la página de Informes con IA.' },
    { q: '¿En qué plan está la historia clínica?', a: 'Las notas clínicas y el historial del paciente forman parte de todos los planes. Los archivos del paciente en tu Google Drive también están en todos los planes. Las notas de voz se suman desde el plan Profesional.' },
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

export default async function HistoriaClinicaPage() {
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
        featureList: ['Notas clínicas con editor de texto con formato', 'Autoguardado de borradores', 'Módulo de registro propio por especialidad', 'Notas de voz con transcripción por IA', 'Edición y eliminación de notas', 'Archivos del paciente en Google Drive', 'Versión de impresión de la historia clínica', 'Borradores de informes a partir de las notas'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Historia clínica', item: URL_PAGINA },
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
                <div className="eyebrow">Historia clínica</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Historia clínica digital: <em className="serif-it">toda la evolución del paciente, en un solo lugar.</em>
                </h1>
                <p className="lead">
                  Notas clínicas por turno, un módulo de registro propio para tu especialidad, notas dictadas por voz y estudios guardados en tu Google Drive. Y cuando lo necesitás, la historia completa lista para imprimir.
                </p>
                <div className="nutri-cta-row">
                  <HistoriaCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</HistoriaCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito. Las notas clínicas están en todos los planes.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">HISTORIA CLÍNICA</div>
                      <div className="nutri-mock-title">Ficha del paciente</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Notas</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Por turno</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Borrador</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Autoguardado</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Historia</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Imprimible</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Nota clínica</div>
                      <div className="nutri-meal-detail">Texto con formato, o dictada por voz</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Módulo de tu especialidad</div>
                      <div className="nutri-meal-detail">Campos propios, como signos vitales o refracción</div>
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
                ¿Qué es la <em className="serif-it">historia clínica de Klia?</em>
              </h2>
              <p className="lead">
                La historia clínica de Klia reúne, en la ficha de cada paciente, sus notas clínicas, los registros propios de tu especialidad, los estudios que adjuntás y los informes que generás. Las notas se escriben con un editor de texto con formato o se dictan por voz, se guardan como borrador mientras trabajás y se pueden editar. Las asistentes no tienen acceso al historial clínico. Las notas están incluidas en todos los planes.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Todo en la ficha</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Todo lo que necesitás para <em className="serif-it">registrar la evolución.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCalendarGreen /></div>
                <h3>Notas clínicas por turno</h3>
                <p>Escribís la nota con un editor de texto con formato. Queda con fecha y hora en el historial del paciente.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Autoguardado de borradores</h3>
                <p>Mientras escribís, Klia guarda la nota como borrador. Si cerrás sin querer, la retomás donde la dejaste.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconChart /></div>
                <h3>Módulo por especialidad</h3>
                <p>Cada especialidad tiene sus propios campos: signos vitales, refracción, escalas, mediciones o prestaciones.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconShare /></div>
                <h3>Notas de voz con IA</h3>
                <p>Dictás la nota y Klia la transcribe al editor, para que la revises. Disponible desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconReceipt /></div>
                <h3>Edición y eliminación</h3>
                <p>Podés editar una nota después de guardarla, o eliminarla con una confirmación previa.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconWallet /></div>
                <h3>Archivos en tu Google Drive</h3>
                <p>Estudios y documentos del paciente, por categoría: laboratorio, imágenes, documentos y otros.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconCalendarGreen /></div>
                <h3>Impresión de la historia</h3>
                <p>Una versión de impresión con tus datos, los del paciente y toda la evolución registrada.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconCheckSmall /></div>
                <h3>Informes a partir de tus notas</h3>
                <p>Con las notas del período, Klia arma un borrador de informe para obras sociales y prepagas.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Por especialidad</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Cada especialidad registra <em className="serif-it">lo que le importa.</em>
                </h2>
                <p className="lead">
                  Al escribir una nota, Klia muestra el módulo de tu especialidad, con sus campos propios.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Clínica Médica: tensión arterial, frecuencia cardíaca y respiratoria, saturación, temperatura, peso, altura e IMC</CheckItem>
                  <CheckItem>Psicología: escalas PHQ-9 y GAD-7 y registro de riesgo</CheckItem>
                  <CheckItem>Kinesiología: dolor (EVA), rango de movimiento y fuerza (Daniels)</CheckItem>
                  <CheckItem>Oftalmología: refracción, presión intraocular, paquimetría, biomicroscopía y fondo de ojo</CheckItem>
                  <CheckItem>Nutrición: pliegues, perímetros, IMC y gasto energético basal</CheckItem>
                  <CheckItem>Odontología: prestación realizada, caras e historial de la pieza</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">MÓDULO</div>
                      <div className="nutri-mock-title">Según tu especialidad</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Clínica Médica</div>
                      <div className="nutri-meal-detail">Signos vitales con IMC calculado</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Kinesiología</div>
                      <div className="nutri-meal-detail">Dolor, rango de movimiento y fuerza</div>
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
                <div className="eyebrow">Voz y borradores</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Dictás la nota y <em className="serif-it">Klia la transcribe.</em>
                </h2>
                <p className="lead">
                  Podés grabar la nota en lugar de tipearla. Klia la transcribe con IA, en español, y queda en el editor para que la revises y la ajustes.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Sumás el dictado al texto existente o lo reemplazás</CheckItem>
                  <CheckItem>La nota se guarda como borrador mientras trabajás</CheckItem>
                  <CheckItem>Podés editarla después, con el mismo editor de texto</CheckItem>
                  <CheckItem>Las notas de voz están disponibles desde el plan Profesional</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">NOTA</div>
                      <div className="nutri-mock-title">Nueva nota clínica</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Grabación</div>
                      <div className="nutri-meal-detail">Se transcribe con IA al editor</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Borrador</div>
                      <div className="nutri-meal-detail">Se guarda solo mientras escribís</div>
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
                <div className="eyebrow">Impresión</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Toda la historia, <em className="serif-it">lista para imprimir.</em>
                </h2>
                <p className="lead">
                  Desde el historial del paciente abrís una versión de impresión con tus datos profesionales y la evolución completa.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Encabezado con tu nombre y tu matrícula</CheckItem>
                  <CheckItem>Datos del paciente y rango de fechas de los registros</CheckItem>
                  <CheckItem>Notas y registros de especialidad en una sola vista</CheckItem>
                  <CheckItem>Los borradores no se incluyen</CheckItem>
                  <CheckItem>Leyenda de confidencialidad según las leyes 25.326 y 26.529</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">IMPRESIÓN</div>
                      <div className="nutri-mock-title">Historia clínica</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Evolución</div>
                      <div className="nutri-meal-detail">Las notas de cada turno</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Confidencialidad</div>
                      <div className="nutri-meal-detail">Leyenda de datos de salud protegidos</div>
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
                <h3>Cargá a tu paciente</h3>
                <p>Registrás sus datos y, si querés, conectás tu Google Drive para sus estudios.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Escribí o dictá la primera nota</h3>
                <p>Desde el turno o desde la ficha, con el módulo de tu especialidad.</p>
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
                Una historia clínica ordenada, <em className="serif-it" style={{ color: 'var(--coral)' }}>más tiempo para tus pacientes.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis y registrá tu primera nota en minutos.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <HistoriaCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</HistoriaCta>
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
