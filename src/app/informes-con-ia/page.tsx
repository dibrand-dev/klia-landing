import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import InformesCta from './InformesCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'

// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Informes médicos con IA para obras sociales y prepagas | Klia'
const DESCRIPTION = 'Generá con IA un borrador de informe para obras sociales y prepagas a partir de tus notas clínicas. Lo revisás, lo firmás y sale en PDF. Desde el plan Profesional.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/informes-con-ia/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia Informes con IA — El borrador sale de tus notas, la firma es tuya',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

const URL_PAGINA = 'https://www.klia.com.ar/informes-con-ia'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PAGINA },
  openGraph: { url: URL_PAGINA, title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

function getFaqs(precios: string) {
  return [
    { q: '¿Cómo se generan los informes con IA en Klia?', a: 'Desde la solapa Informes de la ficha del paciente elegís el tipo de solicitud, el diagnóstico CIE-10 y el período. Klia toma las notas clínicas de ese período y redacta con IA un borrador con diagnóstico, motivo, resumen de evolución y justificación médica. Vos lo revisás, lo editás y lo firmás.' },
    { q: '¿Desde qué notas se arma el informe?', a: 'Desde las notas clínicas del período que elegís, sin contar las que están en borrador. Si en ese período no hay notas, Klia te avisa y no genera el informe.' },
    { q: '¿La IA puede inventar datos?', a: 'Klia le indica a la IA que use únicamente la información de tus notas y que no invente datos ni diagnósticos. Aun así es un borrador: tenés que revisarlo antes de firmar.' },
    { q: '¿El informe con IA reemplaza mi criterio profesional?', a: 'No. Klia redacta un borrador a partir de tus notas clínicas. Vos lo revisás, lo editás y lo firmás: el informe final siempre es tuyo.' },
    { q: '¿Qué tipos de informe puedo generar?', a: 'Autorización de tratamiento psicológico, autorización de tratamiento médico, solicitud de medicamento especial, incorporación a programa crónico y renovación de autorización. También podés escribir otro motivo.' },
    { q: '¿Puedo editar el borrador?', a: 'Sí. Podés modificar el texto directamente, regenerarlo, guardarlo como borrador para seguir después o eliminarlo. Un informe ya firmado queda en solo lectura.' },
    { q: '¿Cómo se firma el informe?', a: 'Al firmar, Klia genera un PDF con tu membrete y tu firma escaneada, que cargás una sola vez en Ajustes. El PDF incluye tu nombre, especialidad, matrícula, dirección y datos de contacto, y la fecha de emisión.' },
    { q: '¿Dónde se guarda el PDF del informe?', a: 'Si tenés Google Drive conectado, se guarda en tu Drive, en una carpeta de Informes con el apellido del paciente, y queda el enlace en la ficha. Si no tenés Drive conectado, el PDF se descarga directamente.' },
    { q: '¿Qué datos se envían a la IA?', a: 'Para redactar el borrador, Klia usa Google Gemini. Se procesan las notas clínicas del período elegido y los datos del encabezado del informe: nombre, DNI, fecha de nacimiento, obra social, plan y número de afiliado del paciente.' },
    { q: '¿Sirve para mi especialidad?', a: 'El borrador se arma con tus propias notas. Los tipos de solicitud y la lista de diagnósticos CIE-10 incluyen opciones de salud mental y de clínica general, y siempre podés escribir otro motivo.' },
    { q: '¿Puedo generar certificados de asistencia?', a: 'Sí. En la misma solapa Informes generás certificados de asistencia en PDF, con el texto precargado con los datos del paciente, que podés editar antes de emitirlo.' },
    { q: '¿En qué plan está incluido?', a: 'Los informes con IA están disponibles desde el plan Profesional.' },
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

export default async function InformesConIaPage() {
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
        featureList: ['Borrador de informe médico con IA a partir de las notas clínicas del período', 'Tipo de solicitud y diagnóstico CIE-10 a elección', 'Datos de afiliación del paciente en el encabezado', 'Edición, regeneración y guardado como borrador', 'PDF con membrete y firma escaneada del profesional', 'Guardado en el Google Drive del profesional', 'Certificados de asistencia en PDF'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Informes con IA', item: URL_PAGINA },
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
                <div className="eyebrow">Informes con IA</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Informes con IA: <em className="serif-it">el borrador sale de tus notas, la firma es tuya.</em>
                </h1>
                <p className="lead">
                  Elegís el motivo, el diagnóstico y el período, y Klia redacta un borrador de informe para obras sociales y prepagas a partir de tus notas clínicas. Lo revisás, lo editás y lo firmás: sale en PDF con tu membrete.
                </p>
                <div className="nutri-cta-row">
                  <InformesCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</InformesCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito. Desde el plan Profesional.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">INFORME MÉDICO</div>
                      <div className="nutri-mock-title">Borrador</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Estado</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Borrador</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Origen</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>Tus notas</div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Salida</div>
                      <div className="nutri-stat-value" style={{ fontSize: 15 }}>PDF firmado</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Revisá antes de firmar</div>
                      <div className="nutri-meal-detail">Podés editar el texto directamente</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Firma escaneada</div>
                      <div className="nutri-meal-detail">Se agrega al PDF con tu membrete</div>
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
                ¿Cómo funcionan los <em className="serif-it">informes con IA de Klia?</em>
              </h2>
              <p className="lead">
                Desde la solapa Informes de la ficha del paciente elegís el tipo de solicitud, el diagnóstico CIE-10 y el período a considerar. Klia toma las notas clínicas de esas fechas y redacta con IA, usando Google Gemini, un informe con diagnóstico, motivo, resumen de evolución y justificación médica. Es un borrador: lo revisás, lo editás y lo firmás, y se genera el PDF con tu membrete. Está disponible desde el plan Profesional.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Del registro al informe</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Lo que ya escribiste, <em className="serif-it">convertido en informe.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconReceipt /></div>
                <h3>Tipo de solicitud</h3>
                <p>Autorización de tratamiento psicológico o médico, medicamento especial, programa crónico, renovación u otro motivo que escribas vos.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Diagnóstico CIE-10</h3>
                <p>Buscás el diagnóstico por código o descripción en una lista de diagnósticos CIE-10 frecuentes.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconCalendarGreen /></div>
                <h3>Período a considerar</h3>
                <p>Indicás desde y hasta qué fecha. Se usan las notas clínicas de ese período, sin contar las que están en borrador.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconChart /></div>
                <h3>Observaciones</h3>
                <p>Sumás cualquier dato relevante y queda en el informe como observaciones del profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconWallet /></div>
                <h3>Datos de afiliación</h3>
                <p>El encabezado incluye los datos que ya cargaste del paciente: DNI, fecha de nacimiento, obra social, plan y número de afiliado.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Sin inventar datos</h3>
                <p>Klia le indica a la IA que use solo la información de tus notas y que no invente datos ni diagnósticos. Igual, revisalo siempre.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconReceipt /></div>
                <h3>Certificados de asistencia</h3>
                <p>En la misma solapa generás certificados de asistencia en PDF, con el texto precargado con los datos del paciente.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Estructura del informe</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Un informe ordenado, <em className="serif-it">en lenguaje clínico formal.</em>
                </h2>
                <p className="lead">
                  El borrador tiene secciones claras, pensadas para presentar ante una obra social o una prepaga.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Encabezado con los datos del paciente y el período evaluado</CheckItem>
                  <CheckItem>Diagnóstico principal y motivo del informe</CheckItem>
                  <CheckItem>Resumen de evolución clínica, en prosa</CheckItem>
                  <CheckItem>Justificación médica de la prestación solicitada</CheckItem>
                  <CheckItem>Observaciones del profesional, si las agregaste</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">ESTRUCTURA</div>
                      <div className="nutri-mock-title">Informe médico</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Diagnóstico principal</div>
                      <div className="nutri-meal-detail">Código y descripción CIE-10</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Resumen de evolución clínica</div>
                      <div className="nutri-meal-detail">Redactado a partir de tus notas</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Justificación médica</div>
                      <div className="nutri-meal-detail">De la prestación o tratamiento solicitado</div>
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
                <div className="eyebrow">Revisión y firma</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Lo firmás vos, <em className="serif-it">y sale en PDF con tu membrete.</em>
                </h2>
                <p className="lead">
                  Al firmar, Klia genera un PDF A4 con tu nombre, especialidad y matrícula, el texto del informe, tu firma escaneada y tus datos de contacto.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Cargás tu firma escaneada una sola vez, en Ajustes</CheckItem>
                  <CheckItem>Con Google Drive conectado, el PDF se guarda en una carpeta de Informes con el apellido del paciente</CheckItem>
                  <CheckItem>Sin Drive conectado, el PDF se descarga directamente</CheckItem>
                  <CheckItem>El informe firmado queda en solo lectura</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">INFORME FIRMADO</div>
                      <div className="nutri-mock-title">PDF</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Membrete</div>
                      <div className="nutri-meal-detail">Nombre, especialidad, matrícula y dirección</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Firma escaneada</div>
                      <div className="nutri-meal-detail">Con fecha de emisión</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Guardado</div>
                      <div className="nutri-meal-detail">En tu Google Drive, si lo conectaste</div>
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
                <div className="eyebrow">Datos e IA</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Qué se envía a la IA, <em className="serif-it">dicho con claridad.</em>
                </h2>
                <p className="lead">
                  Para redactar el borrador, Klia usa Google Gemini. Se procesan las notas clínicas del período que elegiste y los datos del encabezado del informe: nombre, DNI, fecha de nacimiento, obra social, plan y número de afiliado.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Vos elegís el paciente y el período de cada informe</CheckItem>
                  <CheckItem>Nada queda firmado sin tu revisión</CheckItem>
                  <CheckItem>Podés eliminar un borrador cuando quieras</CheckItem>
                  <CheckItem>Cada profesional accede solo a sus propios pacientes</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">CONTROL</div>
                      <div className="nutri-mock-title">Antes de firmar</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Revisá el contenido</div>
                      <div className="nutri-meal-detail">Klia te lo recuerda antes de firmar</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Regenerar o editar</div>
                      <div className="nutri-meal-detail">Hasta que el texto sea el que querés</div>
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
                <h3>Cargá tus notas clínicas</h3>
                <p>El informe se arma con las notas que ya registrás en la historia clínica.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Generá el borrador</h3>
                <p>En la solapa Informes de la ficha elegís motivo, diagnóstico y período, y revisás el resultado.</p>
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
                Menos tiempo redactando, <em className="serif-it" style={{ color: 'var(--coral)' }}>más tiempo con tus pacientes.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis y generá tu primer informe a partir de tus propias notas.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <InformesCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</InformesCta>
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
