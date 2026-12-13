'use client'

import { useState } from 'react'
import { Plus, Minus, Chat } from '@/components/ui/Icons'

const ITEMS = [
  {
    q: '¿Tengo que preparar algo antes de cada sesión?',
    a: 'No. Klia organiza automáticamente los turnos del día y genera resúmenes clínicos con IA antes de cada sesión, sin que tengas que configurar nada.',
  },
  {
    q: '¿Qué pasa con mi información clínica? ¿Es segura?',
    a: 'Sí. Los datos viajan y se guardan cifrados, cada profesional accede solo a sus propios pacientes y la base está inscripta ante la AAIP según la Ley 25.326 de Protección de Datos Personales.',
  },
  {
    q: '¿Cómo funciona el cobro con Mercado Pago?',
    a: 'Vinculás tu propia cuenta de Mercado Pago y generás un link de pago por turno. El paciente paga desde su celular y el dinero se acredita directamente en tu cuenta: Klia no intermedia ni cobra ningún tipo de comisión por esos cobros. Disponible desde el plan Profesional.',
  },
  {
    q: '¿Los informes con IA reemplazan mi criterio profesional?',
    a: 'No. Klia redacta un borrador a partir de tus notas clínicas. Vos lo revisás, lo editás y lo firmás: el informe final siempre es tuyo.',
  },
  {
    q: '¿Puedo migrar desde mi sistema actual?',
    a: 'Si tenés tus pacientes en Excel, CSV o Google Sheets, el equipo de soporte se encarga de la importación sin costo adicional. Para iniciar el proceso escribí a soporte@klia.com.ar.',
  },
  {
    q: '¿Funciona si trabajo en clínica con varios profesionales?',
    a: 'Hoy cada cuenta de Klia corresponde a un profesional. En el plan Premium podés sumar asistentes para ayudarte con la gestión, sin acceso a tu historial de notas.',
  },
  {
    q: '¿Cuánto cuesta? ¿Hay permanencia?',
    a: 'Sin permanencia, sin tarjeta para empezar y con 21 días gratis. Los planes vigentes están en la página de precios.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number>(0)

  return (
    <section id="faq" className="py-32 bg-white">
      <div className="max-w-container mx-auto px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-20 items-start">
          {/* Left sticky */}
          <div className="lg:sticky lg:top-28">
            <div className="eyebrow mb-4 reveal">Preguntas frecuentes</div>
            <h2 className="h-2 reveal reveal-d1" style={{ color: '#0E1430', marginTop: 14 }}>
              Lo que solemos responder antes.
            </h2>
            <p className="lead reveal reveal-d2 mt-6">
              ¿No encontrás tu pregunta? Escribinos por WhatsApp y te contestamos en menos de una hora.
            </p>
            <a
              href="https://wa.me/5491165939115"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost mt-6 reveal reveal-d3 inline-flex"
            >
              <Chat size={16} /> Hablar con el equipo
            </a>
          </div>

          {/* Right accordion */}
          <div>
            {ITEMS.map((it, i) => {
              const isOpen = open === i
              return (
                <div
                  key={i}
                  className="border-b border-line reveal"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <button
                    className="w-full flex justify-between items-center gap-6 py-6 text-left"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-geist), system-ui, sans-serif',
                        fontSize: 'clamp(18px, 1.4vw, 22px)',
                        fontWeight: 500,
                        letterSpacing: '-0.015em',
                        color: isOpen ? '#3F519E' : '#0E1430',
                        transition: 'color .2s ease',
                      }}
                    >
                      {it.q}
                    </span>
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
                      style={{
                        background: isOpen ? '#3F519E' : '#F7F8FB',
                        color: isOpen ? '#fff' : '#3F519E',
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                      }}
                    >
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      transition: 'grid-template-rows .35s cubic-bezier(.2,.8,.2,1)',
                    }}
                  >
                    <div style={{ overflow: 'hidden' }}>
                      <div
                        className="text-slate text-sm leading-relaxed"
                        style={{ paddingBottom: isOpen ? 24 : 0 }}
                      >
                        {it.a}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
