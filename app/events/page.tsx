import type { Metadata } from 'next'
import { createPublicClient } from '@/utils/supabase/public'
import EventsContent from './events-content'
import JsonLd from '@/app/components/JsonLd'
import { getEventsItemListSchema, getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Events Calendar, DJ Lineups & RSVPs in Midtown Houston',
  description:
    'See what is coming up at Reset HTX in Midtown Houston. Browse weekly House, R&B, Afrobeats, and Latin DJ nights, Wednesday Patio Hours, free RSVPs, and VIP table bookings.',
  path: '/events',
})

// Refresh hourly
export const revalidate = 3600

export default async function EventsPage() {
  const supabase = createPublicClient()

  const { data: events } = await supabase
    .from('events')
    .select('*')
    .order('date', { ascending: true })

  const allEvents = events || []
  const todayHouston = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })
  const hasUpcomingEvents = allEvents.some((ev) => String(ev.date || '').slice(0, 10) >= todayHouston)

  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-20 px-6">
      <JsonLd
        schema={
          hasUpcomingEvents
            ? [
                getEventsItemListSchema(allEvents),
                getBreadcrumbSchema([{ name: 'Events Calendar', path: '/events' }]),
              ]
            : getBreadcrumbSchema([{ name: 'Events Calendar', path: '/events' }])
        }
      />
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h1 className="font-heading text-5xl md:text-7xl font-bold uppercase mb-6">
            Events{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#D4AF37] to-[#F0DEAA]">
              Calendar
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Secure your spot at the hottest nights in Houston. <br />
            Switch views below to find your date.
          </p>
        </div>

        {/* INTERACTIVE CONTENT (Tabs + Views) */}
        <EventsContent events={events || []} />
      </div>
    </main>
  )
}
