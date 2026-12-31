'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, Sparkles } from 'lucide-react'
import { formatEventTime, isEventPastOrEnded } from '../utils/format'

interface EventItem {
  id: string
  title: string
  date: string
  time: string | null
  end_time?: string | null
  image_url: string | null
  category?: string
  ticket_price?: number
  table_price?: number
  is_external_event?: boolean
  external_url?: string
  description?: string | null
  [key: string]: unknown
}

interface WeeklyProgrammingSectionProps {
  events?: EventItem[]
  onEventClick?: (event: EventItem) => void
}

interface ProgramConfig {
  day: string
  title: string
  badge: string
  defaultTime: string
  description: string
  defaultImage: string
  queryKeywords: string[]
}

const PROGRAM_DEFS: ProgramConfig[] = [
  {
    day: 'Wednesday',
    title: 'Open House',
    badge: 'House',
    defaultTime: '9:00 PM - 2:00 AM',
    description:
      'Midweek house music on the Midtown rooftop after Wednesday Patio Hours (4 to 8 PM), with free RSVP and complimentary table reservations.',
    defaultImage: '/images/venue/reset-indoor-outdoor-patio.webp',
    queryKeywords: ['open house', 'patio'],
  },
  {
    day: 'Thursday',
    title: 'You Deserve This',
    badge: 'R&B',
    defaultTime: '9:00 PM - 2:00 AM',
    description:
      'Thursday night R&B and feel-good sounds on our Void sound system, with free RSVP and complimentary VIP table reservations.',
    defaultImage: '/images/venue/reset-sound-salon.webp',
    queryKeywords: ['you deserve this', 'rnb', 'r&b'],
  },
  {
    day: 'Friday',
    title: 'Friday Exchange',
    badge: 'Hip Hop 30+',
    defaultTime: '11:00 PM - 2:00 AM',
    description:
      "Midtown Houston's late-night Friday Hip Hop experience for a mature 30+ crowd, featuring headline DJs and raised VIP sections.",
    defaultImage:
      'https://yhmvfouigexsqnxccpah.supabase.co/storage/v1/object/public/images/1783550034377.jpg',
    queryKeywords: ['friday exchange', 'hip hop'],
  },
  {
    day: 'Saturday',
    title: 'Saturday Rooftop Nights',
    badge: 'Nightlife',
    defaultTime: '10:00 PM - 2:00 AM',
    description:
      'High-energy indoor-outdoor Saturday DJ showcases, guest collectives, and VIP group celebrations overlooking Downtown Houston.',
    defaultImage: '/images/venue/reset-dj-booth-led.webp',
    queryKeywords: ['saturday', 'privet', 'skyline', 'nightlife'],
  },
  {
    day: 'Sunday',
    title: 'Reset Sundays',
    badge: 'Global Sounds',
    defaultTime: '3:00 PM - 10:00 PM',
    description:
      'Close out the weekend on the open-air terrace with Afrobeats, Dancehall, and Amapiano sets, free RSVP, and free table booking.',
    defaultImage:
      'https://yhmvfouigexsqnxccpah.supabase.co/storage/v1/object/public/images/1785267875265.jpg',
    queryKeywords: ['reset sundays', 'sunday', 'afrobeat'],
  },
]

function getNextWeekdayDate(dayName: string): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const targetDay = days.indexOf(dayName)
  const nowHoustonStr = new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' })
  const now = new Date(nowHoustonStr)
  const diff = (targetDay - now.getDay() + 7) % 7
  const nextDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff)
  const y = nextDate.getFullYear()
  const m = String(nextDate.getMonth() + 1).padStart(2, '0')
  const d = String(nextDate.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getWeekdayName(dateStr: string): string {
  const d = new Date(`${String(dateStr).slice(0, 10)}T12:00:00Z`)
  return d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'America/Chicago' })
}

export default function WeeklyProgrammingSection({
  events = [],
  onEventClick,
}: WeeklyProgrammingSectionProps) {
  const futureEvents = events
    .filter((ev) => !isEventPastOrEnded(ev.date, ev.time, ev.end_time))
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''))

  const programCards = PROGRAM_DEFS.map((prog, index) => {
    const keywordMatch = futureEvents.find((ev) => {
      const title = (ev.title || '').toLowerCase()
      const cat = (ev.category || '').toLowerCase()
      return (
        getWeekdayName(ev.date) === prog.day &&
        prog.queryKeywords.some((kw) => title.includes(kw) || cat.includes(kw))
      )
    })

    const dayFallbackMatch = futureEvents.find((ev) => getWeekdayName(ev.date) === prog.day)
    const bestEvent = keywordMatch || dayFallbackMatch || null
    const upcomingFallbackDate = getNextWeekdayDate(prog.day)

    const eventPayload: EventItem = bestEvent
      ? {
          ...bestEvent,
          title: bestEvent.title || prog.title,
          image_url: bestEvent.image_url || prog.defaultImage,
          category: bestEvent.category || prog.badge,
          description: bestEvent.description || prog.description,
        }
      : {
          id: `prog-${index}`,
          title: prog.title,
          date: upcomingFallbackDate,
          time: '21:00:00',
          end_time: '02:00:00',
          image_url: prog.defaultImage,
          category: prog.badge,
          ticket_price: 0,
          table_price: prog.day === 'Friday' || prog.day === 'Saturday' ? 100 : 0,
          description: prog.description,
        }

    const cardImage = bestEvent?.image_url || prog.defaultImage
    const cardTitle = bestEvent?.title || prog.title
    const cardBadge = bestEvent?.category || prog.badge
    const displayTime = bestEvent?.time
      ? formatEventTime(bestEvent.time, bestEvent.end_time)
      : prog.defaultTime
    const priceDisplay = bestEvent?.is_external_event
      ? 'Tickets Online'
      : !bestEvent?.ticket_price || Number(bestEvent.ticket_price) === 0
      ? 'Free RSVP'
      : `$${bestEvent.ticket_price}`

    return {
      prog,
      bestEvent,
      eventPayload,
      cardImage,
      cardTitle,
      cardBadge,
      displayTime,
      priceDisplay,
    }
  })

  const handleCardClick = (item: (typeof programCards)[0]) => {
    if (item.bestEvent && onEventClick) {
      onEventClick(item.eventPayload)
    }
  }

  return (
    <section
      className="py-20 sm:py-28 relative overflow-hidden"
      style={{ background: '#050505' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-4">
          <div>
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] mb-3"
              style={{
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(212,175,55,0.45)',
                color: '#F5E6BE',
                backdropFilter: 'blur(12px)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-mono text-[#E5C158]">
                CHAPTER // 03 · WEEKLY LINEUP
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-white">
              Weekly <span className="gold-gradient-text">Lineup</span>
            </h2>
          </div>
          <Link
            href="/events"
            className="btn-gold-shimmer inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.18em]"
          >
            <span>Full Schedule</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Horizontal scroll cards */}
        <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory custom-scrollbar -mx-4 px-4">
          {programCards.map((item, idx) => {
            const inner = (
              <>
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image
                    src={item.cardImage}
                    alt={`${item.cardTitle} at Reset HTX`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    style={{ filter: 'brightness(1.06) contrast(1.02) saturate(1.08)' }}
                    sizes="300px"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(10,10,12,0.75) 0%, transparent 50%)',
                    }}
                  />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider"
                      style={{ background: '#D4AF37', color: '#000' }}
                    >
                      {item.cardBadge}
                    </span>
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider text-white"
                      style={{
                        background: 'rgba(0,0,0,0.7)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {item.prog.day}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="font-heading text-base font-bold text-white uppercase group-hover:text-[#D4AF37] transition-colors leading-tight">
                      {item.cardTitle}
                    </h3>
                  </div>
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center gap-1.5 text-[#D4AF37] text-[11px] font-bold uppercase tracking-wider font-sans mb-2">
                    <Clock className="w-3 h-3 shrink-0" />
                    <span className="truncate">{item.displayTime}</span>
                  </div>
                  <p className="text-zinc-400 text-[11px] font-sans leading-relaxed line-clamp-2 font-light mb-3 flex-1">
                    {item.prog.description}
                  </p>
                  <div
                    className="flex items-center justify-between pt-2"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <span className="text-white font-bold font-sans text-[11px] uppercase tracking-wider">
                      {item.priceDisplay}
                    </span>
                    <span className="text-[#D4AF37] text-[11px] font-bold uppercase tracking-wider group-hover:text-white transition-colors">
                      {item.bestEvent ? 'Details & Book →' : 'See Calendar →'}
                    </span>
                  </div>
                </div>
              </>
            )

            const cardClass =
              'shrink-0 w-[280px] sm:w-[300px] snap-start flex flex-col rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:-translate-y-1'
            const cardStyle = {
              background: 'rgba(10,10,12,0.85)',
              border: '1px solid rgba(255,255,255,0.08)',
            }

            return item.bestEvent ? (
              <div
                key={idx}
                onClick={() => handleCardClick(item)}
                className={cardClass}
                style={cardStyle}
              >
                {inner}
              </div>
            ) : (
              <Link key={idx} href="/events" className={cardClass} style={cardStyle}>
                {inner}
              </Link>
            )
          })}
          <div className="w-4 shrink-0" />
        </div>
      </div>
    </section>
  )
}
