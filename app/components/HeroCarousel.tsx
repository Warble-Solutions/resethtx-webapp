'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { formatEventTime } from '../utils/format'
import InquireModal from '@/app/components/InquireModal'
import EventModal from '@/app/components/EventModal'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type SlideType = 'BRAND' | 'EVENT'

interface BaseSlide {
  id: string
  type: SlideType
  image_url: string | null
  image_position?: string
}

interface BrandSlide extends BaseSlide {
  type: 'BRAND'
  title: string
  subtitle: string
  description: string
  buttonText?: string
  buttonLink?: string
  secondaryText?: string
  secondaryLink?: string
}

interface EventSlide extends BaseSlide {
  type: 'EVENT'
  title: string
  date: string
  time: string | null
  end_time?: string | null
  featured_image_url: string | null
  description: string | null
  category?: string
  ticket_price?: number
  price?: number
  is_sold_out?: boolean
  is_external_event?: boolean
  external_url?: string
  featured_description?: string
}

type Slide = BrandSlide | EventSlide

interface Event {
  id: string
  title: string
  date: string
  time: string | null
  end_time?: string | null
  image_url: string | null
  featured_image_url: string | null
  description: string | null
  featured_description?: string
  ticket_price?: number
  price?: number
  is_sold_out?: boolean
  is_external_event?: boolean
  external_url?: string
}

interface HeroCarouselProps {
  events: Event[]
  onEventClick?: (event: Event) => void
  onInquire?: () => void
}

export default function HeroCarousel({ events, onEventClick, onInquire }: HeroCarouselProps) {
  const fixedSlides: BrandSlide[] = [
    {
      id: 'venue-identity',
      type: 'BRAND',
      title: 'RESET ROOFTOP LOUNGE',
      subtitle: '606 Dennis St · Midtown Houston',
      description:
        'Open-air Downtown skyline views, scratch kitchen plates, raised VIP sections, and Houston DJs Wednesday through Sunday.',
      image_url: '/images/venue/reset-skyline-terrace.webp',
      buttonText: 'Book a Table',
      buttonLink: '/reset-booking',
      secondaryText: 'View Food Menu',
      secondaryLink: '/menu',
    },
    {
      id: 'static-brand-slide',
      type: 'BRAND',
      title: 'PRIVATE ROOFTOP EVENTS',
      subtitle: 'Sections & Full Buyouts (10 to 450 Guests)',
      description:
        'Skyline views instead of another hotel ballroom. Host company mixers, birthdays, brand launches, and full rooftop buyouts minutes from Downtown.',
      image_url: '/images/venue/reset-lounge-bar-sweep.webp',
      buttonText: 'Private Events',
      buttonLink: '/private-events',
      secondaryText: 'View Food Menu',
      secondaryLink: '/menu',
    },
    {
      id: 'fixed-wednesday-open-house',
      type: 'BRAND',
      title: 'WEDNESDAY NIGHTS AT RESET',
      subtitle: 'Every Wednesday · Patio 4 PM & Open House 9 PM',
      description:
        'Catch golden hour on the patio with $10 valet from 4 to 8 PM, then stay for Open House DJ sets from 9 PM to 2 AM. Free RSVP and free section booking.',
      image_url: '/images/venue/reset-indoor-outdoor-patio.webp',
      buttonText: 'See Wednesday Lineup',
      buttonLink: '/events',
      secondaryText: 'Reserve Free Table',
      secondaryLink: '/reset-booking',
    },
    {
      id: 'fixed-thursday-rnb',
      type: 'BRAND',
      title: 'YOU DESERVE THIS',
      subtitle: 'Every Thursday · 9 PM to 2 AM · R&B',
      description:
        'Thursday night R&B and feel-good sets on our Void sound system in Midtown Houston, with free RSVP and complimentary VIP table reservations.',
      image_url: '/images/venue/reset-sound-salon.webp',
      buttonText: 'RSVP Free',
      buttonLink: '/events',
      secondaryText: 'Reserve Free Table',
      secondaryLink: '/reset-booking',
    },
    {
      id: 'fixed-weekend-nights',
      type: 'BRAND',
      title: 'FRIDAY & SATURDAY NIGHTS',
      subtitle: 'Fri & Sat · Open Until 2 AM',
      description:
        'Late-night Hip Hop 30+, House, and headline Houston DJs across our indoor sound salon and open-air terrace. Lock in your VIP booth early.',
      image_url: '/images/venue/reset-dj-booth-led.webp',
      buttonText: 'Upcoming Events',
      buttonLink: '/events',
      secondaryText: 'Book VIP Section',
      secondaryLink: '/reset-booking',
    },
    {
      id: 'fixed-sunday-reset',
      type: 'BRAND',
      title: 'RESET SUNDAYS',
      subtitle: 'Every Sunday · 3 PM to 10 PM',
      description:
        'Close out your weekend above Midtown with Afrobeats, Dancehall, and Amapiano on the open-air terrace. Free RSVP and $0 table booking fee.',
      image_url: '/images/venue/reset-vip-platforms.webp',
      buttonText: 'Sunday Schedule',
      buttonLink: '/events',
      secondaryText: 'Reserve Free Table',
      secondaryLink: '/reset-booking',
    },
  ]

  const eventSlides: EventSlide[] = (events || []).slice(0, 3).map((e) => ({
    ...e,
    type: 'EVENT' as const,
  }))

  const allSlides: Slide[] = [...fixedSlides, ...eventSlides]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isInquireOpen, setIsInquireOpen] = useState(false)
  const [selectedHeroEvent, setSelectedHeroEvent] = useState<Event | null>(null)
  const [contentVisible, setContentVisible] = useState(true)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [touchEndX, setTouchEndX] = useState<number | null>(null)

  const goToSlide = useCallback((idx: number) => {
    setContentVisible(false)
    setTimeout(() => {
      setCurrentIndex(idx)
      setContentVisible(true)
    }, 260)
  }, [])

  const nextSlide = useCallback(() => {
    goToSlide((currentIndex + 1) % allSlides.length)
  }, [currentIndex, allSlides.length, goToSlide])

  const prevSlide = useCallback(() => {
    goToSlide((currentIndex - 1 + allSlides.length) % allSlides.length)
  }, [currentIndex, allSlides.length, goToSlide])

  useEffect(() => {
    if (allSlides.length <= 1) return
    if (timerRef.current) clearTimeout(timerRef.current)
    const duration = currentIndex === 0 ? 7500 : 5000
    timerRef.current = setTimeout(nextSlide, duration)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [nextSlide, allSlides.length, currentIndex])

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX)
    setTouchEndX(null)
  }
  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX)
  }
  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return
    const distance = touchStartX - touchEndX
    if (distance > 45) nextSlide()
    else if (distance < -45) prevSlide()
    setTouchStartX(null)
    setTouchEndX(null)
  }

  const currentSlide = allSlides[currentIndex]

  const getEventDate = (dateStr: string) => {
    return new Date(`${String(dateStr).slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      timeZone: 'America/Chicago',
    })
  }

  const getEventActionLabel = (slide: EventSlide) => {
    if (slide.is_sold_out) return 'Sold Out'
    if (slide.is_external_event) return 'Get Tickets'
    const effectivePrice = Number(slide.ticket_price ?? slide.price ?? 0)
    return effectivePrice === 0 ? 'Free RSVP' : 'Get Tickets'
  }

  const handleEventSlideClick = (slide: EventSlide) => {
    if (onEventClick) {
      onEventClick(slide as unknown as Event)
    } else {
      setSelectedHeroEvent(slide as unknown as Event)
    }
  }

  return (
    <section
      className="relative h-[100dvh] min-h-[580px] max-h-[1000px] w-full overflow-hidden bg-black flex flex-col justify-between items-center select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Persistent semantic H1 when carousel rotates past slide 0 */}
      {currentIndex !== 0 && (
        <h1 className="sr-only">
          Reset HTX Rooftop Lounge &amp; Nightlife in Midtown Houston
        </h1>
      )}

      {/* BACKGROUND SLIDES */}
      {allSlides.map((slide, index) => {
        let bgImage = slide.image_url || ''
        if (slide.type === 'EVENT') {
          bgImage = slide.featured_image_url || slide.image_url || ''
        }

        const shouldRenderImage =
          index === 0 ||
          index === currentIndex ||
          index === (currentIndex + 1) % allSlides.length ||
          index === (currentIndex - 1 + allSlides.length) % allSlides.length

        return (
          <div
            key={slide.id}
            className="absolute inset-0"
            style={{
              opacity: index === currentIndex ? 1 : 0,
              zIndex: index === currentIndex ? 10 : 0,
              transition: 'opacity 1s ease-in-out',
              pointerEvents: index === currentIndex ? 'auto' : 'none',
            }}
          >
            <div className="relative w-full h-full">
              {bgImage && shouldRenderImage ? (
                <Image
                  src={bgImage}
                  alt={
                    index === 0
                      ? 'Reset HTX Midtown Houston Rooftop Lounge & Skyline Terrace'
                      : `${slide.title} at Reset HTX Midtown Houston`
                  }
                  fill
                  sizes="100vw"
                  className="object-cover"
                  style={{
                    filter: 'brightness(0.86) contrast(1.04) saturate(1.08)',
                    objectPosition: slide.image_position || 'center',
                    transform: index === currentIndex ? 'scale(1.05)' : 'scale(1)',
                    transition: 'transform 10s ease-out',
                  }}
                  priority={index === 0}
                />
              ) : (
                <div className="w-full h-full bg-[#0d0d0f]" />
              )}

              {/* Subtle dark tint + radial legibility scrim */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.32) 35%, rgba(0,0,0,0.42) 70%, rgba(5,5,5,0.88) 100%)',
                }}
              />
            </div>
          </div>
        )
      })}

      {/* TOP SAFE SPACING FOR NAVBAR */}
      <div className="pt-20 sm:pt-24 md:pt-28 shrink-0 w-full" />

      {/* CENTER CONTENT */}
      <div className="flex-1 flex flex-col justify-center items-center w-full max-w-4xl px-4 sm:px-6 z-20 text-center my-auto py-2 sm:py-4">
        <div
          style={{
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.45s ease, transform 0.45s ease',
          }}
          className="flex flex-col items-center w-full max-w-3xl mx-auto"
        >
          {/* Slide counter pill */}
          <div
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.2em] mb-4 sm:mb-5 shadow-lg max-w-full"
            style={{
              background: 'rgba(0,0,0,0.75)',
              borderColor: 'rgba(212,175,55,0.45)',
              color: '#D4AF37',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse shrink-0" />
            <span className="font-mono shrink-0">
              {String(currentIndex + 1).padStart(2, '0')} / {String(allSlides.length).padStart(2, '0')}
            </span>
            <span style={{ color: '#555' }} className="shrink-0">·</span>
            <span className="truncate max-w-[235px] sm:max-w-none">
              {currentSlide.type === 'EVENT'
                ? currentSlide.category || 'FEATURED EVENT'
                : currentSlide.subtitle || 'MIDTOWN HOUSTON'}
            </span>
          </div>

          {/* BRAND SLIDE */}
          {currentSlide.type === 'BRAND' && (
            <>
              {currentIndex === 0 ? (
                <h1
                  className="font-heading text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase leading-[1.06] mb-3 sm:mb-4"
                  style={{
                    textShadow: '0 4px 30px rgba(0,0,0,0.98), 0 2px 10px rgba(0,0,0,0.9)',
                  }}
                >
                  {currentSlide.title}
                </h1>
              ) : (
                <h2
                  className="font-heading text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase leading-[1.06] mb-3 sm:mb-4"
                  style={{
                    textShadow: '0 4px 30px rgba(0,0,0,0.98), 0 2px 10px rgba(0,0,0,0.9)',
                  }}
                >
                  {currentSlide.title}
                </h2>
              )}

              <p
                className="font-sans text-zinc-100 text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-6 sm:mb-7 font-normal line-clamp-3 px-2 sm:px-0"
                style={{
                  textShadow: '0 2px 14px rgba(0,0,0,0.95), 0 1px 4px rgba(0,0,0,0.9)',
                }}
              >
                {currentSlide.description}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto max-w-xs sm:max-w-none mx-auto">
                {currentSlide.buttonLink ? (
                  <Link
                    href={currentSlide.buttonLink}
                    className="w-full sm:w-auto btn-gold-shimmer py-3 sm:py-3.5 px-8 sm:px-10 rounded-full tracking-[0.18em] text-[11px] sm:text-xs uppercase text-center"
                  >
                    {currentSlide.buttonText || 'Explore'}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (onInquire) onInquire()
                      else setIsInquireOpen(true)
                    }}
                    className="w-full sm:w-auto btn-gold-shimmer py-3 sm:py-3.5 px-8 sm:px-10 rounded-full tracking-[0.18em] text-[11px] sm:text-xs uppercase text-center cursor-pointer"
                  >
                    Plan Your Event
                  </button>
                )}
                <Link
                  href={currentSlide.secondaryLink || '/menu'}
                  className="w-full sm:w-auto py-3 sm:py-3.5 px-8 sm:px-10 rounded-full tracking-[0.18em] text-[11px] sm:text-xs uppercase text-center font-bold text-white/95 hover:text-[#D4AF37] transition-colors"
                  style={{
                    background: 'rgba(10,10,12,0.72)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  {currentSlide.secondaryText || 'View Food Menu'}
                </Link>
              </div>
            </>
          )}

          {/* EVENT SLIDE */}
          {currentSlide.type === 'EVENT' && (
            <>
              <h2
                className="font-heading text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase leading-[1.06] mb-3 sm:mb-4"
                style={{
                  textShadow: '0 4px 30px rgba(0,0,0,0.98), 0 2px 10px rgba(0,0,0,0.9)',
                }}
              >
                {currentSlide.title}
              </h2>

              <div
                className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-zinc-100 text-[11px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 px-4 sm:px-6 py-2 rounded-full max-w-[92vw] shadow-lg"
                style={{
                  background: 'rgba(0,0,0,0.75)',
                  border: '1px solid rgba(212,175,55,0.4)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span className="text-[#D4AF37] font-bold">
                  🗓 {getEventDate(currentSlide.date)}
                </span>
                <span style={{ color: '#555' }}>·</span>
                <span>⏰ {formatEventTime(currentSlide.time, currentSlide.end_time)}</span>
                {currentSlide.ticket_price ? (
                  <>
                    <span style={{ color: '#555' }}>·</span>
                    <span className="text-[#D4AF37] font-extrabold">
                      ${currentSlide.ticket_price}
                    </span>
                  </>
                ) : null}
              </div>

              {(currentSlide.featured_description || currentSlide.description) && (
                <p
                  className="font-sans text-zinc-100 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed mb-5 sm:mb-7 line-clamp-2 font-normal px-2 sm:px-0"
                  style={{
                    textShadow: '0 2px 14px rgba(0,0,0,0.95), 0 1px 4px rgba(0,0,0,0.9)',
                  }}
                >
                  {currentSlide.featured_description || currentSlide.description}
                </p>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto max-w-xs sm:max-w-none mx-auto">
                <button
                  type="button"
                  onClick={() => handleEventSlideClick(currentSlide)}
                  disabled={Boolean(currentSlide.is_sold_out)}
                  className={`w-full sm:w-auto py-3 sm:py-3.5 px-8 sm:px-10 rounded-full tracking-[0.18em] text-[11px] sm:text-xs uppercase ${
                    currentSlide.is_sold_out
                      ? 'bg-zinc-700 text-zinc-300 font-bold cursor-not-allowed'
                      : 'btn-gold-shimmer cursor-pointer'
                  }`}
                >
                  {getEventActionLabel(currentSlide)}
                </button>
                <Link
                  href={`/events/${currentSlide.id}`}
                  className="w-full sm:w-auto py-3 sm:py-3.5 px-8 sm:px-10 rounded-full tracking-[0.18em] text-[11px] sm:text-xs uppercase text-center text-white/95 font-bold hover:text-[#D4AF37] transition-colors"
                  style={{
                    background: 'rgba(10,10,12,0.72)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  View Details
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      {/* PREV / NEXT ARROWS (Desktop) */}
      {allSlides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full items-center justify-center text-white/80 hover:text-[#D4AF37] cursor-pointer group transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(10,10,12,0.65)',
              border: '1px solid rgba(212,175,55,0.3)',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
            }}
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full items-center justify-center text-white/80 hover:text-[#D4AF37] cursor-pointer group transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(10,10,12,0.65)',
              border: '1px solid rgba(212,175,55,0.3)',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
            }}
          >
            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </>
      )}

      {/* MOBILE BOTTOM BAR */}
      <div
        className="sm:hidden z-30 w-full px-4 pb-4 pt-2 shrink-0 flex flex-col items-center gap-1.5"
        style={{ background: 'linear-gradient(to top, #050505, transparent)' }}
      >
        <div className="flex items-center justify-center gap-1.5 py-1">
          {allSlides.map((_, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="transition-all duration-300 rounded-full cursor-pointer"
              style={{
                width: idx === currentIndex ? '24px' : '6px',
                height: '5px',
                background: idx === currentIndex ? '#D4AF37' : 'rgba(255,255,255,0.3)',
                boxShadow: idx === currentIndex ? '0 0 8px rgba(212,175,55,0.7)' : 'none',
              }}
            />
          ))}
        </div>
        <div className="text-[9px] tracking-[0.15em] uppercase text-zinc-400 font-sans">
          <span className="text-[#D4AF37] font-semibold">Hours:</span> Wed 4P-12A · Thu-Sat 4P-2A · Sun 3P-10P
        </div>
      </div>

      {/* DESKTOP BOTTOM STRIP */}
      <div
        className="hidden sm:block z-30 w-full shrink-0 py-3 px-6"
        style={{
          background: 'rgba(5,5,5,0.85)',
          borderTop: '1px solid rgba(212,175,55,0.15)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between text-[10px] uppercase tracking-[0.15em] text-zinc-400 font-sans">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold">Hours:</span>
            <span>Wed 4pm-12am · Thu-Sat 4pm-2am · Sun 3pm-10pm</span>
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <span className="text-[#D4AF37] font-semibold">606 Dennis St</span>
            <span>· Midtown Houston</span>
          </div>
          <div className="flex items-center gap-1">
            {allSlides.map((_, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => goToSlide(idx)}
                className="font-mono text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer transition-all"
                style={{
                  background: idx === currentIndex ? '#D4AF37' : 'transparent',
                  color: idx === currentIndex ? '#000' : '#666',
                  boxShadow: idx === currentIndex ? '0 0 10px rgba(212,175,55,0.4)' : 'none',
                }}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>
      </div>

      <InquireModal isOpen={isInquireOpen} onClose={() => setIsInquireOpen(false)} />

      <EventModal
        event={selectedHeroEvent}
        isOpen={!!selectedHeroEvent}
        onClose={() => setSelectedHeroEvent(null)}
      />
    </section>
  )
}
