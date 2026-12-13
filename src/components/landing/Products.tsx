'use client'

import { useState } from 'react'
import { Wallet, Brain, Calendar, Check, Apple, Chat, FileText } from '@/components/ui/Icons'

type Bullet = string | { title: string; desc: string }

const TABS: {
  id: string
  label: string
  Icon: React.ComponentType<{ size?: number; className?: string }>
  title: string
  body: string
  bullets: Bullet[]
  accentColor: string
  footer?: string
  href?: string
}[] = [
  {
    id: 'atenciones',
    label: 'Atenciones del Día',
    Icon: Brain,
    title: 'Tu sala de espera inteligente.',
    body: 'Visualizá todos los turnos del día en orden cronológico y generá un resumen clínico con IA antes de cada sesión. La IA se adapta automáticamente a tu especialidad — psicología, kinesiología, pediatría y más.',
    bullets: ['Turnos del día ordenados por horario', 'Resumen clínico con IA pre-sesión', 'Adaptación automática por especialidad', 'Vista rápida del historial del paciente'],
    accentColor: '#5B6CF9',
    href: '/atenciones-del-dia',
  },
  {
    id: 'mp',
    label: 'Cobros Mercado Pago',
    Icon: Wallet,
    title: 'El paciente paga, Klia hace el resto.',
    body: 'Generá un link de pago de Mercado Pago al agendar el turno o dejá que tus pacientes abonen al reservar online. El cobro se acredita directo en tu cuenta de Mercado Pago, sin ninguna comisión de Klia, y el turno se confirma solo cuando el pago se aprueba.',
    bullets: [
      { title: 'Link de pago por turno', desc: 'Al agendar un turno individual con pago previo, Klia le envía al paciente un link de Mercado Pago por email, con el plazo de pago que definas.' },
      { title: 'Reserva online con pago', desc: 'Con “Requiere pago para confirmar”, el turno se crea recién cuando el pago se aprueba. También podés ofrecer transferencia como alternativa.' },
      { title: 'Cobro directo, sin comisión de Klia', desc: 'Vinculás tu propia cuenta de Mercado Pago y el dinero se acredita directamente en ella. Klia no cobra ningún tipo de comisión por esos cobros.' },
    ],
    accentColor: '#00B1EA',
    href: '/cobros-mercado-pago',
  },
  {
    id: 'ia',
    label: 'Informes con IA',
    Icon: Brain,
    title: 'De tus notas al informe, listo para firmar.',
    body: 'Elegí el motivo, el diagnóstico y el período: Klia redacta con IA un borrador de informe para obras sociales y prepagas a partir de tus notas clínicas. Lo revisás, lo editás y lo firmás en PDF con tu firma escaneada.',
    bullets: ['Borrador a partir de las notas del período', 'Tipo de solicitud y diagnóstico CIE-10', 'Edición y regeneración antes de firmar', 'PDF con membrete y firma escaneada', 'Guardado en tu Google Drive'],
    accentColor: '#8C6ED8',
    href: '/informes-con-ia',
  },
  {
    id: 'agenda',
    label: 'Agenda inteligente',
    Icon: Calendar,
    title: 'Una agenda que entiende tu práctica.',
    body: 'Visualizá tu semana de un vistazo, recibí un aviso cuando un horario se superpone y sincronizá con Google Calendar. Todo en un solo lugar.',
    bullets: ['Vistas día, semana y mes', 'Sincronización con Google Calendar', 'Videollamadas con enlace de Meet', 'Turnos recurrentes y entrevistas'],
    accentColor: '#3D9C6B',
    href: '/agenda-inteligente',
  },
  {
    id: 'historia',
    label: 'Historia clínica',
    Icon: FileText,
    title: 'Toda la evolución del paciente, en un solo lugar.',
    body: 'Notas clínicas por turno con el módulo de tu especialidad, dictado por voz y estudios en tu Google Drive. Y la historia completa, lista para imprimir.',
    bullets: ['Notas con autoguardado de borrador', 'Módulo de registro propio por especialidad', 'Notas de voz con transcripción por IA', 'Archivos en tu Google Drive e impresión de la historia'],
    accentColor: '#2F7FD0',
    href: '/historia-clinica',
  },
  {
    id: 'nutricion',
    label: 'Plan Alimentario',
    Icon: Apple,
    title: 'Tu vademécum y tus planes, en un solo lugar.',
    body: 'Buscá el alimento, cargá la cantidad, y el cálculo de macros aparece solo. Compartilo con un link que se actualiza si lo editás.',
    bullets: ['Vademécum con más de 7.300 alimentos', 'Cálculo automático de energía, proteínas, grasas y carbohidratos', 'Link público del plan, sin login para el paciente', 'Historial completo de planes por paciente'],
    accentColor: '#C98A2C',
  },
  {
    id: 'recordatorios',
    label: 'Recordatorios',
    Icon: Chat,
    title: 'Reducí las inasistencias hasta en un 25 %.',
    body: 'La evidencia clínica muestra que un recordatorio por WhatsApp previo al turno reduce entre un 20 % y un 25 % las inasistencias, y permite que el paciente cancele con tiempo para que puedas reasignar el horario.',
    bullets: [
      'Recordatorio automático 24 hs antes por WhatsApp y correo',
      'Confirmación o cancelación por parte del paciente',
      'Envío solo a pacientes con consentimiento',
      'Número verificado de Klia, sin configuración',
    ],
    accentColor: '#25A969',
    footer: 'Fuentes: Estudio en el sistema público de salud de Buenos Aires (preprint, 2026); Am J Med, 2010.',
    href: '/recordatorios',
  },
]

export default function Products() {
  const [active, setActive] = useState(TABS[0].id)
  const current = TABS.find((t) => t.id === active)!
  const { Icon } = current

  return (
    <section id="producto" className="py-36 bg-white">
      <div className="max-w-container mx-auto px-7">
        <div className="section-head mb-32 max-w-2xl">
          <div className="eyebrow mb-4 reveal">Producto</div>
          <h2 className="h-2 reveal reveal-d1" style={{ color: '#0E1430' }}>
            Una solución integral para cada etapa de tu práctica.
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto gap-2 p-1.5 bg-bg-alt border border-line rounded-full w-fit mx-auto mb-12 max-w-full reveal">
          {TABS.map((t) => {
            const TabIcon = t.Icon
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={[
                  'flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                  active === t.id
                    ? 'bg-white text-klia shadow-sm-klia'
                    : 'text-ink-2 hover:text-klia',
                ].join(' ')}
              >
                <TabIcon size={18} />
                <span>{t.label}</span>
              </button>
            )
          })}
        </div>

        {/* Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Copy */}
          <div>
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-7"
              style={{ background: `${current.accentColor}15`, color: current.accentColor }}
            >
              <Icon size={28} />
            </div>
            <h3
              className="mb-5"
              style={{
                fontFamily: 'var(--font-geist), system-ui, sans-serif',
                fontSize: 'clamp(22px, 2.2vw, 30px)',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                maxWidth: '14ch',
                color: '#0E1430',
              }}
            >
              {current.title}
            </h3>
            <p className="lead mb-7">{current.body}</p>

            <ul className="grid grid-cols-2 gap-3 mb-8 p-0 list-none">
              {current.bullets.map((b, i) =>
                typeof b === 'string' ? (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink-2">
                    <Check size={16} className="flex-shrink-0 mt-0.5" style={{ color: current.accentColor }} />
                    <span>{b}</span>
                  </li>
                ) : (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check size={16} className="flex-shrink-0 mt-1" style={{ color: current.accentColor }} />
                    <div>
                      <div className="text-sm font-medium text-ink-1">{b.title}</div>
                      <div className="text-xs text-ink-2 mt-0.5 leading-relaxed">{b.desc}</div>
                    </div>
                  </li>
                )
              )}
            </ul>

            {current.footer && (
              <p className="text-xs text-ink-2" style={{ opacity: 0.7 }}>{current.footer}</p>
            )}

            {current.href && (
              <a href={current.href} className="text-sm font-medium inline-flex mt-3" style={{ color: current.accentColor }}>
                Conocé más sobre este módulo →
              </a>
            )}

          </div>

          {/* Phone visual */}
          <div className="flex items-center justify-center relative min-h-[520px]">
            <div className="relative z-10">
              <PhoneApp />
            </div>
            <div
              className="absolute w-3/4 h-3/4 rounded-full opacity-25 pointer-events-none"
              style={{ background: `radial-gradient(circle, ${current.accentColor} 0%, transparent 60%)`, filter: 'blur(80px)' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneApp() {
  return (
    <div
      style={{
        width: 260,
        height: 530,
        background: '#FFFFFF',
        borderRadius: 40,
        border: '1px solid #E5E7EF',
        overflow: 'hidden',
        boxShadow: '0 40px 80px -20px rgba(14,20,48,.15), 0 10px 30px -10px rgba(14,20,48,.08)',
        position: 'relative',
      }}
    >
      {/* Status bar */}
      <div
        style={{
          height: 32,
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          position: 'relative',
        }}
      >
        <span style={{ fontSize: 11, fontWeight: 700, color: '#0E1430', zIndex: 1, position: 'relative' }}>9:41</span>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 80,
            height: 24,
            background: '#0E1430',
            borderBottomLeftRadius: 14,
            borderBottomRightRadius: 14,
          }}
        />
        <div style={{ display: 'flex', gap: 4, alignItems: 'center', zIndex: 1, position: 'relative' }}>
          <div style={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
            {[4, 6, 8, 10].map((h, i) => (
              <div key={i} style={{ width: 2.5, height: h, borderRadius: 1, background: i < 3 ? '#0E1430' : '#CBD0DB' }} />
            ))}
          </div>
          <div style={{ width: 20, height: 10, borderRadius: 2, border: '1.5px solid #0E1430', position: 'relative', marginLeft: 3 }}>
            <div style={{ position: 'absolute', right: -3, top: '50%', transform: 'translateY(-50%)', width: 2, height: 5, background: '#0E1430', borderRadius: 1 }} />
            <div style={{ margin: '1.5px 2px', height: 5, background: '#3D9C6B', borderRadius: 1 }} />
          </div>
        </div>
      </div>

      {/* App content */}
      <div style={{ padding: '14px 16px 0', background: '#fff', height: 'calc(100% - 32px)', position: 'relative', overflow: 'hidden' }}>

        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div>
            <div style={{ color: '#5A607A', fontSize: 10, marginBottom: 2 }}>Buen día, Dra.</div>
            <div style={{ color: '#0E1430', fontSize: 16, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2 }}>Lucía Méndez</div>
          </div>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: '#FFD3CC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              fontWeight: 700,
              color: '#8B4040',
              flexShrink: 0,
            }}
          >
            LM
          </div>
        </div>

        {/* Tab pills */}
        <div style={{ display: 'flex', gap: 5, marginBottom: 14 }}>
          {[{ l: 'Hoy', a: true }, { l: 'Semana', a: false }, { l: 'Pacientes', a: false }].map(({ l, a }) => (
            <div
              key={l}
              style={{
                padding: '4px 11px',
                borderRadius: 999,
                background: a ? '#0E1430' : '#F7F8FB',
                color: a ? '#fff' : '#5A607A',
                fontSize: 10,
                fontWeight: a ? 600 : 400,
              }}
            >
              {l}
            </div>
          ))}
        </div>

        {/* Revenue card */}
        <div
          style={{
            background: 'linear-gradient(135deg, #3F519E 0%, #2F3F82 100%)',
            borderRadius: 14,
            padding: '12px 14px',
            marginBottom: 14,
          }}
        >
          <div style={{ color: 'rgba(255,255,255,.65)', fontSize: 8, letterSpacing: '.08em', marginBottom: 5 }}>
            COBRADO ESTE MES
          </div>
          <div style={{ color: '#fff', fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1 }}>
            $487.200
          </div>
          <div style={{ color: 'rgba(255,255,255,.6)', fontSize: 8.5, marginTop: 4 }}>+72,4% vs. mes pasado</div>
          <div style={{ display: 'flex', gap: 3, marginTop: 10, alignItems: 'flex-end' }}>
            {[0.35, 0.55, 0.45, 0.65, 0.4, 0.75, 1].map((h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 18 * h,
                  borderRadius: 2,
                  background: i === 6 ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.3)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Próximo turno row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ color: '#0E1430', fontSize: 11, fontWeight: 600 }}>Próximo turno</div>
          <div style={{ color: '#3F519E', fontSize: 9 }}>Ver agenda →</div>
        </div>

        {/* Appointment card */}
        <div
          style={{
            background: '#F7F8FB',
            borderRadius: 10,
            padding: '9px 10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ color: '#0E1430', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Carolina Vázquez</div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <span style={{ color: '#5A607A', fontSize: 8.5 }}>10:30 · 41 min</span>
              <span style={{ fontSize: 8, padding: '1.5px 5px', borderRadius: 999, background: '#EFF1F7', color: '#5A607A' }}>
                Sesión 12
              </span>
              <span style={{ fontSize: 8, padding: '1.5px 5px', borderRadius: 999, background: '#E5F5EC', color: '#3D9C6B' }}>
                Pagada
              </span>
            </div>
          </div>
          <svg width={7} height={12} viewBox="0 0 7 12" fill="none">
            <path d="M1 1l5 5-5 5" stroke="#C0C4D0" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Bottom nav */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: '#fff',
            borderTop: '1px solid #EFF1F7',
            padding: '8px 8px 12px',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          {/* Analytics */}
          <NavBtn>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#9097B0" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </NavBtn>
          {/* Calendar */}
          <NavBtn>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#9097B0" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </NavBtn>
          {/* Center CTA */}
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: '#3F519E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </div>
          {/* Receipt / Facturar */}
          <NavBtn>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#9097B0" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
            </svg>
          </NavBtn>
          {/* Wallet / Cobrar */}
          <NavBtn>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#9097B0" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
            </svg>
          </NavBtn>
        </div>
      </div>
    </div>
  )
}

function NavBtn({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </div>
  )
}
