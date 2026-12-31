import type { Metadata } from 'next'
import Nav from '@/components/landing/Nav'
import Footer from '@/components/landing/Footer'
import PsicoCta from './PsicoCta'
import DemoCta from '@/components/landing/DemoCta'
import { getPlanes } from '@/lib/planes'
import {
  IconChart, IconShare, IconCalendarGreen, IconWallet,
  IconMic, IconReceipt, IconCheckSmall,
} from '../nutricionistas/nutri-icons'
// Mismo diseño que /nutricionistas: se reutilizan sus estilos
import '../nutricionistas/nutricionistas.css'

const TITLE = 'Software para psicólogos: historia clínica y agenda | Klia'
const DESCRIPTION = 'Software para psicólogos en Argentina: historia clínica, notas por voz, informes para obras sociales, agenda y cobros. 21 días gratis.'
const OG_IMAGE = {
  url: 'https://www.klia.com.ar/psicologos/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Klia para psicólogos — Historia clínica, informes y agenda',
}

// El precio sale de la tabla planes: sin caché para que no quede viejo
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.klia.com.ar/psicologos' },
  openGraph: { url: 'https://www.klia.com.ar/psicologos', title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
}

const URL_PAGINA = 'https://www.klia.com.ar/psicologos'

function getFaqs(precios: string) {
  return [
    { q: '¿Klia sirve como historia clínica psicológica digital?', a: 'Sí. En Klia cargás la admisión, las notas de cada sesión y las escalas, y podés exportar o imprimir la historia clínica de cada paciente.' },
    { q: '¿Klia graba las sesiones?', a: 'Klia no graba sesiones de forma automática. El dictado está pensado para que, al terminar, registres tu propia nota con la voz.' },
    { q: '¿Qué escalas incluye Klia para psicólogos?', a: 'PHQ-9 y GAD-7. Cargás el puntaje, Klia indica la severidad y lo compara con el registro anterior. También podés marcar el nivel de riesgo.' },
    { q: '¿Puedo hacer informes para obras sociales?', a: 'Sí, desde el plan Profesional. Klia redacta con IA un borrador a partir de tus notas del período, y vos lo revisás y firmás.' },
    { q: '¿Qué pasa con los datos cuando uso la inteligencia artificial?', a: 'Para el resumen previo y los borradores de informe, el contenido necesario se procesa con Google Gemini. El audio que dictás se transcribe con Orchard AI.' },
    { q: '¿Sirve para atender online?', a: 'Sí. Con Google Calendar conectado, Klia genera el enlace de Google Meet para tus sesiones online.' },
    { q: '¿Puedo cobrar en dólares?', a: 'Sí. Podés registrar honorarios en pesos, dólares o euros, con reportes separados por moneda.' },
    { q: '¿Cumple con la Ley 25.326 de protección de datos?', a: 'La base de datos de Klia está inscripta ante la AAIP según la Ley 25.326. Los datos viajan y se guardan cifrados.' },
    { q: '¿Cuánto cuesta Klia para psicólogos?', a: precios },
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

export default async function PsicologosPage() {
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
        audience: { '@type': 'Audience', audienceType: 'Psicólogos', geographicArea: { '@type': 'Country', name: 'Argentina' } },
        featureList: ['Admisión del paciente', 'Historia clínica psicológica digital', 'Notas de sesión por voz', 'Escalas PHQ-9 y GAD-7', 'Informes para obras sociales', 'Agenda con recordatorios', 'Cobros'],
        ...(planes && {
          offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio_mensual, priceCurrency: 'ARS' })),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Klia', item: 'https://www.klia.com.ar' },
          { '@type': 'ListItem', position: 2, name: 'Software para psicólogos', item: URL_PAGINA },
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
                <div className="eyebrow">Para psicólogos en Argentina</div>
                <h1 className="h-display" style={{ color: '#0E1430' }}>
                  Software para psicólogos: <em className="serif-it">menos cuaderno, más paciente.</em>
                </h1>
                <p className="lead">
                  Admisión, historia clínica, notas dictadas, informes para obras sociales, turnos y cobros en un solo lugar. Pensado para cómo trabajás: sesión a sesión.
                </p>
                <div className="nutri-cta-row">
                  <PsicoCta source="hero" className="btn btn-accent btn-lg">Probar 21 días gratis</PsicoCta>
                  <a href="#modulos" className="btn btn-ghost btn-lg">Ver cómo funciona</a>
                </div>
                <div className="nutri-fineprint">21 días gratis, sin tarjeta de crédito.</div>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">ANTES DE LA SESIÓN</div>
                      <div className="nutri-mock-title">Resumen de hoy, 16:00</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Último estado</div>
                      <div className="nutri-meal-detail">Ansiedad ante exámenes. Quedó pendiente retomar el registro de pensamientos.</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Medicación e interconsultas</div>
                      <div className="nutri-meal-detail">Medicación indicada por psiquiatría. Interconsulta activa.</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Foco sugerido para hoy</div>
                      <div className="nutri-meal-detail">¿Cómo le fue con el registro? Revisar el descanso de la semana.</div>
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
                ¿Qué es Klia <em className="serif-it">para un psicólogo?</em>
              </h2>
              <p className="lead">
                Klia es un software de gestión de consultorio para psicólogos de Argentina. Reúne en una sola plataforma la admisión del paciente, la historia clínica, las notas de sesión por voz, las escalas PHQ-9 y GAD-7, los informes para obras sociales, la agenda con recordatorios y los cobros.
              </p>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: 'var(--bg-alt)' }}>
          <div className="container">
            <div id="modulos" className="nutri-head">
              <div className="eyebrow">Tu consultorio</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                De la primera entrevista <em className="serif-it">al cobro del mes.</em>
              </h2>
            </div>
            <div className="nutri-grid">
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconReceipt /></div>
                <h3>Admisión estructurada</h3>
                <p>Motivo de consulta, derivación, antecedentes, medicación, abordaje y consentimiento informado con la firma del paciente.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#F1EBFC', color: '#8C6ED8' }}><IconMic /></div>
                <h3>Notas de sesión por voz</h3>
                <p>Terminás la sesión, dictás tu nota y queda transcripta en la historia clínica. También podés escribirla.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconChart /></div>
                <h3>PHQ-9, GAD-7 y riesgo</h3>
                <p>Cargá el puntaje, Klia indica la severidad y lo compara con el registro anterior.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#FFF1EE', color: 'var(--coral)' }}><IconShare /></div>
                <h3>Informes para obras sociales</h3>
                <p>Un borrador armado a partir de tus notas del período, para que lo revises, ajustes y firmes.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCalendarGreen /></div>
                <h3>Agenda de turnos fijos</h3>
                <p>Sesiones semanales o quincenales cargadas una sola vez, presenciales u online con Google Meet.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: 'var(--klia-50)', color: 'var(--klia)' }}><IconWallet /></div>
                <h3>Cobros sin conversaciones incómodas</h3>
                <p>La deuda por paciente a la vista y aviso automático por email, en pesos, dólares o euros.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-row">
              <div className="nutri-col">
                <div className="eyebrow">Historia clínica</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Historia clínica psicológica, <em className="serif-it">al día después de cada sesión.</em>
                </h2>
                <p className="lead">
                  Dictá tu nota apenas se va el paciente y completá las escalas en la misma pantalla. Antes del próximo encuentro, un resumen con IA te recuerda en qué quedaron.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Resumen previo a cada sesión: último estado, medicación, interconsultas y foco sugerido</CheckItem>
                  <CheckItem>Dictado por voz de tus notas, en español</CheckItem>
                  <CheckItem>Historia clínica exportable e imprimible</CheckItem>
                  <CheckItem>Notas por voz y resumen con IA desde el plan Profesional</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">NOTA DE SESIÓN</div>
                      <div className="nutri-mock-title">Escalas y riesgo</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-stat-row">
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">PHQ-9</div>
                      <div className="nutri-stat-value">11<span className="nutri-stat-unit"> Moderada</span></div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">GAD-7</div>
                      <div className="nutri-stat-value">8<span className="nutri-stat-unit"> Leve</span></div>
                    </div>
                    <div className="nutri-stat-tile">
                      <div className="nutri-stat-label">Riesgo</div>
                      <div className="nutri-stat-value">Bajo<span className="nutri-stat-unit"></span></div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Vs. última sesión</div>
                      <div className="nutri-meal-detail">La nota compara los puntajes con el registro anterior.</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Nota dictada</div>
                      <div className="nutri-meal-detail">Trabajamos exposición gradual. Próxima sesión: revisar el registro.</div>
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
                <div className="eyebrow">Informes y obras sociales</div>
                <h2 className="h-2" style={{ color: '#0E1430' }}>
                  Informes psicológicos para obras sociales, <em className="serif-it">sin empezar de cero.</em>
                </h2>
                <p className="lead">
                  Elegís el tipo de solicitud, el diagnóstico y el período. Klia redacta un borrador solo con lo que está en tus notas. La última palabra es tuya.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Códigos CIE-10 frecuentes en salud mental</CheckItem>
                  <CheckItem>Certificados de asistencia en PDF con tu firma escaneada</CheckItem>
                  <CheckItem>Aviso por email antes de que venza una autorización</CheckItem>
                  <CheckItem>Informes desde el plan Profesional</CheckItem>
                </ul>
              </div>
              <div className="nutri-visual">
                <div className="nutri-mock secondary">
                  <div className="nutri-mock-head">
                    <div>
                      <div className="nutri-mock-eyebrow">NUEVO INFORME</div>
                      <div className="nutri-mock-title">Para la obra social</div>
                    </div>
                    <span className="nutri-sample-tag">Datos de ejemplo</span>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Tipo de solicitud</div>
                      <div className="nutri-meal-detail">Autorización de tratamiento psicológico</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Diagnóstico (CIE-10)</div>
                      <div className="nutri-meal-detail">F41.1 · Trastorno de ansiedad generalizada</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Período evaluado</div>
                      <div className="nutri-meal-detail">Se toman las notas clínicas de esas fechas</div>
                    </div>
                  </div>
                  <div className="nutri-meal">
                    <div style={{ minWidth: 0 }}>
                      <div className="nutri-meal-name">Borrador</div>
                      <div className="nutri-meal-detail">Resumen de evolución y justificación, para que lo revises y firmes</div>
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
                  Agenda para psicólogos <em className="serif-it">con recordatorios automáticos.</em>
                </h2>
                <p className="lead">
                  Tu paciente recibe el recordatorio por email y WhatsApp y puede confirmar o cancelar desde ahí. Vos no tenés que perseguir a nadie.
                </p>
                <ul className="nutri-list">
                  <CheckItem>Link público para que reserven su turno</CheckItem>
                  <CheckItem>Sincronización con Google Calendar</CheckItem>
                  <CheckItem>Feriados nacionales y provinciales marcados en tu agenda</CheckItem>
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
                        <div className="nutri-meal-row-name">Mañana, 16:00</div>
                        <div className="nutri-meal-row-status">Lic. Ana Pérez</div>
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
            <div className="nutri-head">
              <div className="eyebrow">Cobros y facturación</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                Cobros y obras sociales <em className="serif-it">de tu consultorio, en orden.</em>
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
                <h3>Obras sociales y prepagas</h3>
                <p>Declarás las sesiones y generás la planilla, con formatos propios para IOMA y Hospital Italiano. Desde el plan Profesional.</p>
              </div>
              <div className="card nutri-card">
                <div className="nutri-card-ico" style={{ background: '#E5F5EC', color: '#3D9C6B' }}><IconCheckSmall /></div>
                <h3>Aviso de deuda automático</h3>
                <p>Klia le escribe al paciente por vos, para que el tema plata no se meta en la sesión. Desde el plan Profesional.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="nutri-section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="nutri-head">
              <div className="eyebrow">Confidencialidad</div>
              <h2 className="h-2" style={{ color: '#0E1430' }}>
                El secreto profesional <em className="serif-it">también es digital.</em>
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
                <p>Registrate con tu email y elegí Psicología como especialidad.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">02</div>
                <h3>Cargá tu primer paciente</h3>
                <p>Sumá sus datos y completá la admisión.</p>
              </div>
              <div className="nutri-step">
                <div className="nutri-step-num">03</div>
                <h3>Dictá tu primera nota</h3>
                <p>Agendá la sesión y, al terminar, registrala con tu voz.</p>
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
                Lo que preguntan <em className="serif-it">los psicólogos.</em>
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
                Tu tiempo es para escuchar, <em className="serif-it" style={{ color: 'var(--coral)' }}>no para administrar.</em>
              </h2>
              <p className="nutri-cta-lead">Empezá con 21 días gratis y llegá a tu próxima sesión con todo a mano.</p>
              <div className="nutri-cta-row" style={{ justifyContent: 'center' }}>
                <PsicoCta source="cta_final" className="btn btn-coral btn-lg">Probar 21 días gratis</PsicoCta>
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
