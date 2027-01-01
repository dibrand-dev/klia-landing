import { MetadataRoute } from 'next'
import { getWebinarsPublicados } from '@/lib/webinars/queries'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const webinars = await getWebinarsPublicados()
  const webinarEntries: MetadataRoute.Sitemap = webinars.map((w) => ({
    url: `https://www.klia.com.ar/webinar/${w.slug}`,
    lastModified: new Date(w.fecha_inicio),
    changeFrequency: 'weekly',
    priority: 0.6,
  }))

  return [
    {
      url: 'https://www.klia.com.ar',
      lastModified: new Date('2026-06-17'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://www.klia.com.ar/producto',
      lastModified: new Date('2026-06-17'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.klia.com.ar/beneficios',
      lastModified: new Date('2026-06-17'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.klia.com.ar/casos',
      lastModified: new Date('2026-06-17'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.klia.com.ar/precios',
      lastModified: new Date('2026-06-17'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://www.klia.com.ar/faq',
      lastModified: new Date('2026-06-17'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/recordatorios',
      lastModified: new Date('2026-10-25'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.klia.com.ar/nutricionistas',
      lastModified: new Date('2026-11-09'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/psicologos',
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/kinesiologos',
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/oftalmologos',
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/odontologos',
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/atenciones-del-dia',
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/cobros-mercado-pago',
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/prensa',
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.klia.com.ar/cobros-y-deuda',
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/facturacion-obras-sociales',
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/historia-clinica',
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/agenda-inteligente',
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/informes-con-ia',
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/equipos-medicos',
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/sobre-klia',
      lastModified: new Date('2026-06-21'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.klia.com.ar/privacidad',
      lastModified: new Date('2026-06-01'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://www.klia.com.ar/terminos',
      lastModified: new Date('2026-06-01'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://www.klia.com.ar/webinar',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: 'https://www.klia.com.ar/demo',
      lastModified: new Date('2027-01-01'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...webinarEntries,
  ]
}
