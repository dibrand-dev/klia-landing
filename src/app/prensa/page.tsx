import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import { getPlanes } from '@/lib/planes'
import { DescargaLink, MailPrensa, CopiarTexto } from './PrensaClient'
import { IconCheckSmall } from '../nutricionistas/nutri-icons'
import DemoCta from '@/components/landing/DemoCta'

// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'
import './prensa.css'

const TITLE = 'Prensa de Klia: kit de prensa, logo y datos para periodistas'
const DESCRIPTION = 'Kit de prensa de Klia: qué es, datos clave, historia del fundador, logo e imágenes para descargar y contacto para medios y periodistas.'
const URL_PAGINA = 'https://www.klia.com.ar/prensa'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/prensa/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia Prensa — Kit de prensa, logo y datos para periodistas',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PAGINA },
  openGraph: { url: URL_PAGINA, title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

const TEXTO_CORTO =
  'Klia es una plataforma argentina de gestión de consultorio para profesionales de la salud independientes. Reúne agenda, historia clínica, cobros, facturación a obras sociales e informes en un solo lugar, con notas de voz e inteligencia artificial. Se lanzó el 25 de mayo de 2026 y la desarrolla Dibrand LLC.'

const TEXTO_LARGO =
  'Klia es una plataforma argentina de gestión de consultorio pensada para profesionales de la salud independientes: psicólogos, kinesiólogos, nutricionistas, odontólogos, oftalmólogos y médicos, entre otros. Reúne agenda, historia clínica, cobros con Mercado Pago, facturación a obras sociales e informes con inteligencia artificial, y permite dictar las notas clínicas por voz. Nació de una encuesta a más de 80 profesionales, de los cuales el 84 % registró un dolor real en las tareas administrativas. Se lanzó el 25 de mayo de 2026. La desarrolla Dibrand LLC y su fundador es Norberto Riccitelli.'

const MODULOS = [
  { t: 'Agenda inteligente', d: 'Turnos por día, semana y mes, series recurrentes, aviso de superposición, videollamadas y Google Calendar.', href: '/agenda-inteligente' },
  { t: 'Historia clínica', d: 'Notas por turno con un módulo propio para cada especialidad, dictado por voz y archivos en Google Drive.', href: '/historia-clinica' },
  { t: 'Cobros con Mercado Pago', d: 'El profesional conecta su cuenta y cobra de forma directa. Klia no cobra comisión por esos pagos.', href: '/cobros-mercado-pago' },
  { t: 'Informes con IA', d: 'Borradores de informes para obras sociales y prepagas a partir de las notas, que el profesional revisa y firma.', href: '/informes-con-ia' },
  { t: 'Atenciones del Día', d: 'La sala de espera del día, con un resumen del historial de cada paciente antes de la consulta.', href: '/atenciones-del-dia' },
]

const ANGULOS = [
  { t: 'Un software hecho para el profesional independiente', d: 'Las alternativas suelen estar pensadas para clínicas con personal administrativo. Klia se diseñó para quien atiende solo, alquila un consultorio y gestiona todo lo demás por su cuenta.', href: '/sobre-klia', l: 'Leer la historia de Klia' },
  { t: 'El papeleo como problema de salud del consultorio', d: 'En la encuesta previa al desarrollo, el 84 % de más de 80 profesionales registró un dolor real en las tareas administrativas.', href: '/sobre-klia', l: 'Ver la investigación' },
  { t: 'Inteligencia artificial con el profesional al mando', d: 'Klia redacta un borrador del informe a partir de las notas del paciente. El profesional lo revisa, lo edita y lo firma.', href: '/informes-con-ia', l: 'Cómo funcionan los informes' },
  { t: 'Cobros directos, sin comisión de Klia', d: 'Con la cuenta de Mercado Pago del profesional vinculada, el dinero se acredita de forma directa y Klia no cobra comisión por esos pagos.', href: '/cobros-mercado-pago', l: 'Ver cómo funcionan los cobros' },
]

const COLORES = [
  { n: 'Celeste', h: '#6ECAEE' },
  { n: 'Azul', h: '#3B7CBF' },
  { n: 'Azul profundo', h: '#355FA9' },
  { n: 'Texto del logotipo', h: '#363539' },
]

function getFaqs(precios: string) {
  return [
    { q: '¿Qué es Klia?', a: 'Klia es una plataforma argentina de gestión de consultorio para profesionales de la salud independientes. Reúne agenda, historia clínica, cobros, facturación a obras sociales e informes en un solo lugar, con notas de voz e inteligencia artificial.' },
    { q: '¿Quién fundó Klia?', a: 'Klia fue creada por Norberto Riccitelli, desarrollador de software y fundador de Dibrand LLC, empresa con más de 9 años de experiencia en soluciones SaaS.' },
    { q: '¿Cuándo se lanzó Klia?', a: 'Klia se lanzó el 25 de mayo de 2026.' },
    { q: '¿Cómo se escribe el nombre?', a: 'Se escribe “Klia”, con mayúscula inicial y el resto en minúscula, no “KLIA”.' },
    { q: '¿Cuánto cuesta Klia?', a: precios },
    { q: '¿Cómo protege Klia los datos de salud?', a: 'Klia trata los datos conforme a la Ley 25.326 de Protección de Datos Personales y tiene un expediente ante la AAIP (EX-2026-51700917). Cada profesional accede solo a sus propios pacientes. Los detalles están en la política de privacidad.' },
    { q: '¿Puedo usar el logo y las imágenes del kit de prensa?', a: 'Sí, para notas sobre Klia. Pedimos no cambiar los colores ni las proporciones del logo y usar la versión blanca sobre fondos oscuros.' },
    { q: '¿Cómo pido una entrevista o más información?', a: 'Escribiendo a hola@klia.com.ar con el asunto “Prensa Klia”. Indicá el medio, el tema de la nota y la fecha de cierre, si la hay.' },
  ]
}

function Filas({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="pr-facts">
      {items.map(([k, v]) => (
        <div className="pr-fact" key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export default async function PrensaPage() {
  const planes = await getPlanes()
  const detalle = planes
    ?.map((p) => `${p.nombre} $${p.precio_mensual.toLocaleString('es-AR')}`)
    .join(', ')
  const textoPrecios = detalle
    ? `Los planes mensuales en pesos son: ${detalle}. Hay 21 días de prueba gratis, sin tarjeta.`
    : 'Los planes vigentes están en la página de precios. Hay 21 días de prueba gratis, sin tarjeta.'
  const faqs = getFaqs(textoPrecios)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.klia.com.ar/#organization',
        name: 'Klia',
        url: 'https://www.klia.com.ar',
        logo: { '@type': 'ImageObject', url: 'https://www.klia.com.ar/prensa/klia-logo-color.png', width: 338, height: 182 },
        description: TEXTO_CORTO,
        foundingDate: '2026-05-25',
        areaServed: { '@type': 'Country', name: 'Argentina' },
        founder: { '@type': 'Person', name: 'Norberto Riccitelli', jobTitle: 'Fundador y CEO', image: 'https://www.klia.com.ar/prensa/norberto-riccitelli-fundador.jpg' },
        parentOrganization: { '@type': 'Organization', name: 'Dibrand LLC' },
        contactPoint: { '@type': 'ContactPoint', contactType: 'press', email: 'hola@klia.com.ar', availableLanguage: 'Spanish' },
        sameAs: [
          'https://www.instagram.com/klia_app/',
          'https://www.facebook.com/kliaapp',
          'https://www.linkedin.com/company/klia-app/',
          'https://www.tiktok.com/@klia.app',
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${URL_PAGINA}#pagina`,
        url: URL_PAGINA,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: 'es-AR',
        about: { '@id': 'https://www.klia.com.ar/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Prensa', item: URL_PAGINA },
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
                <div className="eyebrow">Prensa</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Todo para escribir sobre <em className="serif-it">Klia.</em>
                </h1>
                <p className="lead">
                  Qué es Klia, datos que podés citar, la historia de su fundador, el logo y las imágenes para descargar, y un contacto directo para medios y periodistas.
                </p>
                <div className="nutri-cta-row">
                  <DescargaLink href="/prensa/klia-kit-de-prensa.zip" asset="kit_zip" className="btn btn-accent btn-lg">Descargar el kit de prensa</DescargaLink>
                  <MailPrensa location="hero" className="btn btn-ghost btn-lg">Escribir a prensa</MailPrensa>
                </div>
                <div className="nutri-fineprint">El kit incluye el logo en color y en blanco, el ícono, la foto del fundador y una ficha con los datos clave.</div>
              </div>
              <div className="nutri-visual">
                <div className="pr-logo-hero">
                  <div className="pr-tile" style={{ minHeight: 190 }}>
                    <Image src="/prensa/klia-logo-color.png" alt="Logo de Klia en color" width={338} height={182} priority style={{ width: 260, height: 'auto' }} />
                  </div>
                  <div className="pr-tile dark" style={{ minHeight: 150 }}>
                    <Image src="/prensa/klia-logo-blanco.png" alt="Logo de Klia en blanco sobre fondo oscuro" width={338} height={182} style={{ width: 200, height: 'auto' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Qué es */}
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head tight">
              <div className="eyebrow">En pocas palabras</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                ¿Qué es <em className="serif-it">Klia?</em>
              </h2>
              <p className="lead">{TEXTO_CORTO}</p>
            </div>
            <div className="nutri-row" style={{ alignItems: 'stretch', gap: 24 }}>
              <div className="pr-boiler">
                <h3>Texto corto, unas 50 palabras</h3>
                <p>{TEXTO_CORTO}</p>
                <CopiarTexto texto={TEXTO_CORTO} id="corto" />
              </div>
              <div className="pr-boiler">
                <h3>Texto largo, unas 100 palabras</h3>
                <p>{TEXTO_LARGO}</p>
                <CopiarTexto texto={TEXTO_LARGO} id="largo" />
              </div>
            </div>
          </div>
        </section>

        {/* Datos clave */}
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div className="nutri-head tight">
              <div className="eyebrow">Ficha técnica</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Datos clave <em className="serif-it">para citar.</em>
              </h2>
            </div>
            <Filas
              items={[
                ['Nombre', 'Klia (se escribe “Klia”, no “KLIA”)'],
                ['Qué es', 'Plataforma de gestión de consultorio para profesionales de la salud independientes'],
                ['Lanzamiento', '25 de mayo de 2026'],
                ['País', 'Argentina'],
                ['Fundador', 'Norberto Riccitelli, fundador y CEO'],
                ['Desarrolla', 'Dibrand LLC, con más de 9 años de experiencia en soluciones SaaS'],
                ['Para quién', 'Psicólogos, kinesiólogos, nutricionistas, odontólogos, oftalmólogos, médicos y otros profesionales de la salud que atienden de forma independiente'],
                ['Planes', textoPrecios],
                ['Datos personales', <>Ley 25.326. Expediente ante la AAIP: EX-2026-51700917. <Link href="/privacidad">Política de privacidad</Link></>],
                ['Sitio y aplicación', <><a href="https://www.klia.com.ar">www.klia.com.ar</a> · <a href="https://app.klia.com.ar">app.klia.com.ar</a></>],
              ]}
            />
          </div>
        </section>

        {/* Qué hace */}
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head">
              <div className="eyebrow">El producto</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Qué hace Klia, <em className="serif-it">en cinco módulos.</em>
              </h2>
              <p className="lead">Klia tiene más de 20 módulos. Estos son los que más se consultan.</p>
            </div>
            <div className="nutri-grid">
              {MODULOS.map((m) => (
                <div className="card nutri-card" key={m.t}>
                  <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconCheckSmall /></div>
                  <h3>{m.t}</h3>
                  <p>{m.d}</p>
                  <Link href={m.href} className="pr-card-link">Ver el módulo</Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Historia */}
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">La historia</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Nació de una pregunta <em className="serif-it">en la mesa familiar.</em>
                </h2>
                <p className="lead">
                  En la familia de su fundador hay una psicóloga, una terapista ocupacional y una médica clínica, y en las charlas el tema era siempre el mismo: el tiempo que se pierde cada mes con las obras sociales. Lo que más llamó la atención no fue la queja, sino la resignación: “Así es, no hay otra.”
                </p>
                <p className="lead">
                  Antes de escribir una línea de código se encuestó a más de 80 profesionales de la salud independientes. Klia se lanzó el 25 de mayo de 2026 y se sigue construyendo con el feedback de quienes la usan.
                </p>
                <Link href="/sobre-klia" className="pr-card-link">Leer la historia completa</Link>
              </div>
              <div className="nutri-visual">
                <div className="pr-stats">
                  <div className="pr-stat"><b>80+</b><span>profesionales encuestados</span></div>
                  <div className="pr-stat"><b>84 %</b><span>registró un dolor real en las tareas administrativas</span></div>
                  <div className="pr-stat"><b>9+</b><span>años de experiencia de Dibrand en SaaS</span></div>
                  <div className="pr-stat"><b>20+</b><span>módulos en producción</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ángulos */}
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head">
              <div className="eyebrow">Para una nota</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Cuatro ángulos <em className="serif-it">para contar Klia.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              {ANGULOS.map((a) => (
                <div className="card nutri-card" key={a.t}>
                  <h3>{a.t}</h3>
                  <p>{a.d}</p>
                  <Link href={a.href} className="pr-card-link">{a.l}</Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fundador */}
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div className="pr-founder">
              <div className="pr-founder-photo">
                <Image src="/prensa/norberto-riccitelli-fundador.jpg" alt="Norberto Riccitelli, fundador y CEO de Klia" width={520} height={520} />
              </div>
              <div className="pr-founder-body">
                <div className="eyebrow">El fundador</div>
                <h3>Norberto Riccitelli</h3>
                <p>
                  Fundador y CEO de Klia. Es desarrollador de software y lidera Dibrand LLC, empresa con más de 9 años de experiencia en soluciones SaaS. Construyó Klia desde la convicción de que la tecnología para los profesionales de la salud independientes en Argentina estaba atrasada.
                </p>
                <p>Para pedir una entrevista, escribí a prensa indicando el medio y el tema de la nota.</p>
                <div className="nutri-cta-row">
                  <MailPrensa location="fundador" className="pr-btn-sm">Pedir una entrevista</MailPrensa>
                  <DescargaLink href="/prensa/norberto-riccitelli-fundador.jpg" asset="foto_fundador" className="pr-btn-sm">Descargar la foto</DescargaLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Marca */}
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head">
              <div className="eyebrow">Marca</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Logo, ícono <em className="serif-it">y colores.</em>
              </h2>
              <p className="lead">Todo en formato PNG con fondo transparente. También está en el kit completo, junto con la ficha de datos.</p>
            </div>
            <div className="pr-dl-grid">
              <div className="pr-dl">
                <div className="pr-tile pr-dl-tile">
                  <Image src="/prensa/klia-logo-color.png" alt="Logo de Klia en color" width={338} height={182} style={{ width: 180, height: 'auto' }} />
                </div>
                <h3>Logo en color</h3>
                <p>Para fondos claros. 338 × 182 px.</p>
                <DescargaLink href="/prensa/klia-logo-color.png" asset="logo_color" className="pr-btn-sm">Descargar PNG</DescargaLink>
              </div>
              <div className="pr-dl">
                <div className="pr-tile dark pr-dl-tile">
                  <Image src="/prensa/klia-logo-blanco.png" alt="Logo de Klia en blanco" width={338} height={182} style={{ width: 180, height: 'auto' }} />
                </div>
                <h3>Logo en blanco</h3>
                <p>Para fondos oscuros o fotografías. 338 × 182 px.</p>
                <DescargaLink href="/prensa/klia-logo-blanco.png" asset="logo_blanco" className="pr-btn-sm">Descargar PNG</DescargaLink>
              </div>
              <div className="pr-dl">
                <div className="pr-tile alt pr-dl-tile">
                  <Image src="/prensa/klia-icono.png" alt="Ícono de Klia" width={512} height={512} style={{ width: 120, height: 'auto' }} />
                </div>
                <h3>Ícono</h3>
                <p>Para avatares y espacios cuadrados. 512 × 512 px.</p>
                <DescargaLink href="/prensa/klia-icono.png" asset="icono" className="pr-btn-sm">Descargar PNG</DescargaLink>
              </div>
            </div>

            <div className="nutri-head tight" style={{ marginTop: 56, marginBottom: 8 }}>
              <h3 className="h-3" style={{ color: '#0E1430' }}>Colores del logo</h3>
            </div>
            <div className="pr-swatches">
              {COLORES.map((c) => (
                <div className="pr-swatch" key={c.h}>
                  <div className="pr-swatch-c" style={{ background: c.h }} />
                  <div className="pr-swatch-t"><span className="pr-swatch-n">{c.n}</span><span className="pr-swatch-h">{c.h}</span></div>
                </div>
              ))}
            </div>
            <ul className="nutri-list" style={{ marginTop: 32 }}>
              <li><span className="nutri-list-ico"><IconCheckSmall /></span><span>El nombre se escribe “Klia”, no “KLIA”.</span></li>
              <li><span className="nutri-list-ico"><IconCheckSmall /></span><span>Pedimos no cambiar los colores ni las proporciones del logo.</span></li>
              <li><span className="nutri-list-ico"><IconCheckSmall /></span><span>Sobre fondos oscuros, usá la versión en blanco.</span></li>
            </ul>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div className="nutri-head">
              <div className="eyebrow">Preguntas frecuentes</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Lo que suelen preguntar <em className="serif-it">los medios.</em>
              </h2>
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

        {/* Contacto */}
        <section className="nutri-cta">
          <div className="container">
            <div className="nutri-cta-inner">
              <h2 className="nutri-cta-title">
                ¿Escribís sobre Klia? <em className="serif-it" style={{ color: 'var(--coral)' }}>Te ayudamos.</em>
              </h2>
              <p className="nutri-cta-lead">Escribinos a hola@klia.com.ar con el asunto “Prensa Klia” y te respondemos. Si querés ver el producto, podés agendar una demo.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <MailPrensa location="cta_final" className="btn btn-coral btn-lg">Escribir a prensa</MailPrensa>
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
