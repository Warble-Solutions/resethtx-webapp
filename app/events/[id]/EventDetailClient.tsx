'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, MapPin, Ticket, ArrowLeft } from 'lucide-react'
import EventModal from '@/app/components/EventModal'
import { formatEventTime } from '@/app/utils/format'

interface EventDetailProps {
  event: {
    id: string
    title: string
    date: string
    time: string | null
    end_time?: string | null
    image_url: string | null
    description: string | null
    tickets: number
    is_external_event?: boolean
    external_url?: string
    ticket_price?: number
    ticket_capacity?: number
    table_price?: number
    category?: string
    is_sold_out?: boolean
    has_rsvp?: boolean
    has_tables?: boolean
  }
}

export default function EventDetailClient({ event }: EventDetailProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const eventDayIso = String(event.date).slice(0, 10)
  const todayHouston = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })
  const isPastEvent = eventDayIso < todayHouston

  const formattedDate = new Date(`${eventDayIso}T12:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'America/Chicago',
  })

  const priceDisplay = isPastEvent
    ? 'Past Event'
    : event.is_sold_out
    ? 'Sold Out'
    : event.ticket_price && Number(event.ticket_price) > 0
    ? `$${Number(event.ticket_price).toFixed(2)}`
    : 'Free RSVP / VIP Tables'

  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-[#D4AF37] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Events Calendar
          </Link>
        </div>

        {/* Main Card */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-zinc-950/90 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* Flyer / Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-white/10 bg-zinc-900">
              {event.image_url ? (
                <Image
                  src={event.image_url}
                  alt={`${event.title} at Reset HTX Rooftop Lounge in Midtown Houston`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  priority
                  className="object-cover"
                />
              ) : (
                <Image
                  src="/images/venue/reset-lounge-bar-sweep.webp"
                  alt="Reset HTX Midtown Houston Rooftop Lounge"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  priority
                  className="object-cover opacity-80"
                />
              )}
            </div>
          </div>

          {/* Event Details */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4">
                {event.category || 'Nightlife'}
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-bold uppercase text-white leading-tight mb-6">
                {event.title}
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-white/10 text-sm font-sans mb-6">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                      Date
                    </span>
                    <span className="text-white font-semibold">{formattedDate}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                      Time
                    </span>
                    <span className="text-white font-semibold">
                      {formatEventTime(event.time, event.end_time) || 'Doors Open 8:00 PM'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                      Location
                    </span>
                    <span className="text-white font-semibold">
                      Reset HTX • 606 Dennis St Ste 200, Houston, TX
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Ticket className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                      Admission
                    </span>
                    <span className="text-[#D4AF37] font-bold">{priceDisplay}</span>
                  </div>
                </div>
              </div>

              <h2 className="font-heading text-sm uppercase tracking-[0.2em] text-[#D4AF37] font-bold mb-3">
                About This Event
              </h2>
              <div className="space-y-4 text-zinc-300 font-sans leading-relaxed text-sm sm:text-base whitespace-pre-line">
                {event.description ||
                  `Join us at Reset HTX in Midtown Houston for ${event.title}, with open-air Downtown skyline views, Void sound, house cocktails, hookah, and VIP bottle service.`}
              </div>
            </div>

            {/* CTA + House Rules */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                {isPastEvent ? (
                  <Link
                    href="/events"
                    className="w-full sm:w-auto px-10 py-4 bg-zinc-800 hover:bg-[#D4AF37] text-zinc-200 hover:text-black font-bold uppercase tracking-widest text-xs rounded-full transition-all text-center border border-white/10"
                  >
                    This Event Has Passed • See Upcoming Events
                  </Link>
                ) : event.is_external_event && event.external_url ? (
                  <a
                    href={event.external_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-10 py-4 bg-[#D4AF37] hover:bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full transition-all text-center shadow-[0_0_25px_rgba(212,175,55,0.35)]"
                  >
                    Get Tickets / RSVP &rarr;
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    disabled={!!event.is_sold_out}
                    className="w-full sm:w-auto px-10 py-4 bg-[#D4AF37] hover:bg-white disabled:opacity-50 text-black font-bold uppercase tracking-widest text-xs rounded-full transition-all text-center shadow-[0_0_25px_rgba(212,175,55,0.35)] cursor-pointer"
                  >
                    {event.is_sold_out ? 'Sold Out' : 'Book Tickets / VIP Table'}
                  </button>
                )}

                <Link
                  href="/dress-code"
                  className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-bold uppercase tracking-widest text-xs rounded-full transition-all text-center"
                >
                  21+ &amp; Dress Code Info
                </Link>
              </div>

              <p className="text-xs text-zinc-500 font-sans">
                21+ only with a valid physical government photo ID. Upscale Chic dress code. Door valet out front at 606 Dennis St.
              </p>
            </div>
          </div>
        </article>
      </div>

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        event={event}
      />
    </main>
  )
}
