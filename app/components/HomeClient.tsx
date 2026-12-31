'use client'

import { useState } from 'react'
import HeroCarousel from './HeroCarousel'
import HomeAboutSnippet from './HomeAboutSnippet'
import EventsCalendar from './EventsCalendar'
import TheExperienceSection from './TheExperienceSection'
import RooftopDiningSection from './RooftopDiningSection'
import WeeklyProgrammingSection from './WeeklyProgrammingSection'
import VenueShowcaseSection from './VenueShowcaseSection'
import VipLoungeSection from './VipLoungeSection'
import TestimonialsSection, { type TestimonialItem } from './TestimonialsSection'
import ReviewsCTA from './ReviewsCTA'
import HomeFAQSection from './HomeFAQSection'
import EventModal from './EventModal'
import ReviewModal from './ReviewModal'
import type { UpcomingEventItem } from './UpcomingEventsSection'

interface HomeEventItem extends UpcomingEventItem {
  featured_image_url: string | null
  description: string | null
  featured_description?: string
  section_name?: string
  ticket_price?: number
  table_price?: number
  price?: number
  is_sold_out?: boolean
  is_external_event?: boolean
  external_url?: string
  [key: string]: unknown
}

export default function HomeClient({
  featuredEvents,
  upcomingEvents: _upcomingEvents,
  allEvents,
  testimonials,
}: {
  featuredEvents: HomeEventItem[]
  upcomingEvents: HomeEventItem[]
  allEvents: HomeEventItem[]
  testimonials: TestimonialItem[]
}) {
  void _upcomingEvents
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
      {/* 1. CINEMATIC HERO */}
      <HeroCarousel events={featuredEvents} onEventClick={handleEventClick} />

      {/* 2. ABOUT & VENUE SNAPSHOT */}
      <HomeAboutSnippet />

      {/* 3. INTERACTIVE EVENTS CALENDAR */}
      <EventsCalendar events={allEvents} onEventClick={handleEventClick} />

      {/* 4. CHAPTER 02: THE SPACE (GOLDEN HOUR / NIGHTFALL) */}
      <TheExperienceSection />

      {/* 5. ROOFTOP KITCHEN SPREAD */}
      <RooftopDiningSection />

      {/* 6. CHAPTER 03: WEEKLY LINEUP */}
      <WeeklyProgrammingSection events={allEvents} onEventClick={handleEventClick} />

      {/* 7. CHAPTER 04: PRIVATE EVENTS & BUYOUTS */}
      <VenueShowcaseSection />

      {/* 8. CHAPTER 05: VIP SECTIONS */}
      <VipLoungeSection />

      {/* 9. GUEST TESTIMONIALS */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 10. REVIEWS CTA */}
      <ReviewsCTA onOpenReview={() => setIsReviewModalOpen(true)} />

      {/* 11. ESSENTIAL GUEST FAQ */}
      <HomeFAQSection />

      {/* MODALS */}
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
