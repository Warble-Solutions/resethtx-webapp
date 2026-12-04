import type { Metadata } from 'next'
import HomeClient from './components/HomeClient'
import JsonLd from './components/JsonLd'
import { createPublicClient } from '@/utils/supabase/public'
import { getApprovedTestimonials } from './actions/testimonials'
import { getEventsItemListSchema, getFaqSchema, HOMEPAGE_FAQS } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Reset HTX | Rooftop Lounge, Cocktails & Nightlife in Midtown Houston',
  description:
    "Midtown Houston's indoor-outdoor rooftop lounge and cocktail bar at 606 Dennis St. Open Wednesday through Sunday for Downtown skyline views, kitchen bites, hookah, Wednesday Happy Hour, and late-night DJs.",
  path: '/',
  useAbsoluteTitle: true,
})

// Refresh the page data every hour
export const revalidate = 3600

export default async function Home() {
  const supabase = createPublicClient()
  const todayHouston = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })

  const fetchFeatured = async () => {
    try {
      const { data } = await supabase
        .from('events')
        .select('*, category')
        .eq('is_featured', true)
        .gte('date', todayHouston)
        .order('date', { ascending: true })
        .limit(5)
      return data || []
    } catch (err) {
      console.error('Featured Events Fetch Error:', err)
      return []
    }
  }

  const fetchUpcoming = async () => {
    try {
      const { data } = await supabase
        .from('events')
        .select('*')
        .gte('date', todayHouston)
        .order('date', { ascending: true })
        .limit(4)
      return data || []
    } catch (err) {
      console.error('Upcoming Events Fetch Error:', err)
      return []
    }
  }

  const fetchAll = async () => {
    try {
      const { data } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true })
      return data || []
    } catch (err) {
      console.error('All Events Fetch Error:', err)
      return []
    }
  }

  const [featuredEvents, upcomingEvents, allEvents, testimonials] = await Promise.all([
    fetchFeatured(),
    fetchUpcoming(),
    fetchAll(),
    getApprovedTestimonials(),
  ])

  const homeSchemas: Record<string, unknown>[] = [getFaqSchema(HOMEPAGE_FAQS, '/')]
  if (upcomingEvents.length > 0) {
    homeSchemas.unshift(getEventsItemListSchema(upcomingEvents))
  }

  return (
    <>
      <JsonLd schema={homeSchemas} />
      <HomeClient
        featuredEvents={featuredEvents}
        upcomingEvents={upcomingEvents}
        allEvents={allEvents}
        testimonials={testimonials || []}
      />
    </>
  )
}
