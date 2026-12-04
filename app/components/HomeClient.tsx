'use client'

import { useState } from 'react'
import HeroCarousel from './HeroCarousel'
import UpcomingEventsSection, { type UpcomingEventItem } from './UpcomingEventsSection'
import EventsCalendar from './EventsCalendar'
import TestimonialsSection, { type TestimonialItem } from './TestimonialsSection'
import SonicLandscapeSection from './SonicLandscapeSection'
import EventModal from './EventModal'
import ReviewModal from './ReviewModal'
import ReviewsCTA from './ReviewsCTA'
import ExclusiveAccess from './ExclusiveAccess'
import HappyHourSection from './HappyHourSection'
import HomeFAQSection from './HomeFAQSection'

interface HomeEventItem extends UpcomingEventItem {
  featured_image_url: string | null
  description: string | null
  featured_description?: string
  section_name?: string
  ticket_price?: number
  price?: number
  is_external_event?: boolean
  external_url?: string
}

export default function HomeClient({
  featuredEvents,
  upcomingEvents,
  allEvents,
  testimonials,
}: {
  featuredEvents: HomeEventItem[]
  upcomingEvents: HomeEventItem[]
  allEvents: HomeEventItem[]
  testimonials: TestimonialItem[]
}) {
  const [selectedEvents, setSelectedEvents] = useState<HomeEventItem[] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)

  const handleEventClick = (eventOrEvents: { id: string } | Array<{ id: string }>) => {
    if (Array.isArray(eventOrEvents)) {
      setSelectedEvents(eventOrEvents as HomeEventItem[])
    } else {
      setSelectedEvents([eventOrEvents as HomeEventItem])
    }
    setIsModalOpen(true)
  }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#D4AF37] selection:text-black">
      <HeroCarousel events={featuredEvents} onEventClick={handleEventClick} />

      <EventsCalendar events={allEvents} onEventClick={handleEventClick} />

      <UpcomingEventsSection events={upcomingEvents} />

      <ExclusiveAccess />

      <HappyHourSection />

      <TestimonialsSection testimonials={testimonials} />

      <SonicLandscapeSection />

      <HomeFAQSection />

      <ReviewsCTA onOpenReview={() => setIsReviewModalOpen(true)} />

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        events={selectedEvents}
      />

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
      />
    </main>
  )
}
