import type { MetadataRoute } from 'next'
import { createPublicClient } from '@/utils/supabase/public'

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://resethtx.com'

export const revalidate = 3600

const STATIC_UPDATED_AT = new Date('2026-12-04T00:00:00Z')
const EXCLUDED_EVENT_STATUSES = new Set(['draft', 'cancelled', 'archived'])

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/events`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/menu`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/reset-booking`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/private-events`,
      lastModified: STATIC_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: STATIC_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/dress-code`,
      lastModified: STATIC_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: STATIC_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: STATIC_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/gallery`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.65,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: STATIC_UPDATED_AT,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: STATIC_UPDATED_AT,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  try {
    const supabase = createPublicClient()
    const todayHouston = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })
    const { data: events, error } = await supabase
      .from('events')
      .select('id, date, status')
      .order('date', { ascending: false })
      .limit(100)

    if (error) {
      console.error('Sitemap events query error:', error.message)
      return staticRoutes
    }

    const publishedEvents = (events || []).filter(
      (ev) => !ev.status || !EXCLUDED_EVENT_STATUSES.has(String(ev.status).toLowerCase())
    )

    const eventRoutes: MetadataRoute.Sitemap = publishedEvents.map((ev) => {
      const eventDate = String(ev.date || '').slice(0, 10)
      const isUpcoming = eventDate >= todayHouston
      const parsedEventDate = eventDate ? new Date(`${eventDate}T12:00:00Z`) : STATIC_UPDATED_AT

      return {
        url: `${BASE_URL}/events/${ev.id}`,
        lastModified: isUpcoming ? now : parsedEventDate,
        changeFrequency: isUpcoming ? 'daily' : 'monthly',
        priority: isUpcoming ? 0.85 : 0.5,
      }
    })

    return [...staticRoutes, ...eventRoutes]
  } catch (err) {
    console.error('Sitemap generation error:', err)
    return staticRoutes
  }
}
