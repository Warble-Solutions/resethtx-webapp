'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Sparkles,
  Music2,
  Utensils,
  HeartHandshake,
  ShieldCheck,
  MapPin,
  Clock,
  Compass,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Car,
  Shirt,
  IdCard,
  Volume2,
  Sun,
  Calendar,
} from 'lucide-react'
import type { TestimonialItem } from '@/app/components/TestimonialsSection'

const INLINE_NOISE_DATA_URI =
  "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"

const VERIFIED_MAPS_LINK = 'https://www.google.com/maps?cid=7103925248710962745'

const spaces = [
  {
    id: 'terrace',
    name: 'The Skyline Terrace',
    subtitle: 'Open-air rooftop patio with wide views of Midtown and Downtown Houston.',
    badge: 'Open-Air Rooftop',
    capacity: '250 Guests',
    sqft: '3,200 SQ FT',
    soundRating: 'Sunset Sets & Deep House',
    lighting: '2200K Warm Patio Glow',
    features: [
      'Open 360° views across the Midtown and Downtown Houston skyline',
      'Spacious open-air patio seating with dedicated table service',
      'Motorized retractable pergola that adjusts when Houston weather shifts',
      'Perimeter lounge seating built for groups and golden hour views',
    ],
    image: '/images/venue/reset-skyline-terrace.webp',
    tag: 'Open-Air Patio',
  },
  {
    id: 'salon',
    name: 'The Obsidian Sound Salon',
    subtitle: 'Indoor lounge built around clear club sound, velvet booths, and custom architecture.',
    badge: 'Indoor Lounge',
    capacity: '150 Guests',
    sqft: '2,600 SQ FT',
    soundRating: 'Void-Tuned Club Sound',
    lighting: 'Overhead RGBW LED Grid',
    features: [
      'Fluted walnut wall paneling that keeps bass tight without harsh echo',
      'Velvet VIP booths facing the illuminated RESET DJ booth',
      'Overhead LED tube ceiling programmed to move with the music',
      'Spacious indoor lounge seating and dedicated host service',
    ],
    image: '/images/venue/reset-sound-salon.webp',
    tag: 'Indoor Sound Room',
  },
  {
    id: 'mezzanine',
    name: 'The VIP Mezzanine & Stage',
    subtitle: 'Stepped VIP platforms sitting right above the main floor and DJ booth.',
    badge: 'Raised VIP Sections',
    capacity: '60 Guests',
    sqft: '1,100 SQ FT',
    soundRating: 'Direct Booth Sightlines',
    lighting: 'Warm Under-Step & Booth Dimmers',
    features: [
      'Raised sightlines looking straight over the DJ booth and dance floor',
      'Dedicated table servers and security watching your section all night',
      'Custom group celebration setups for birthdays and special occasions',
      'Quick host check-in for pre-booked VIP groups',
    ],
    image: '/images/venue/reset-vip-platforms.webp',
    tag: 'Raised VIP',
  },
]

const milestones = [
  {
    year: '2021',
    season: 'Autumn',
    title: 'The Blueprint on Dennis St',
    desc: 'Planning started at 606 Dennis St with a simple goal: build a Midtown rooftop where the sound is clean, the food is great, and you actually have room to breathe.',
  },
  {
    year: '2022',
    season: 'Summer',
    title: 'Doors Open in Midtown',
    desc: 'Reset HTX opened its indoor lounge and open-air rooftop terrace, pairing Void-tuned speakers with a rooftop kitchen and spacious lounge.',
  },
  {
    year: '2023',
    season: 'Spring',
    title: 'Weekly Lineups Take Off',
    desc: 'Wednesday Patio Hours and weekend House, R&B, Afrobeats, and Latin nights turned Reset into a regular midweek and weekend stop for Houston crowds.',
  },
  {
    year: 'Today',
    season: 'Midtown HTX',
    title: 'Five Nights a Week',
    desc: 'Open Wednesday through Sunday for sunset skyline views, kitchen plates, late-night DJs, VIP sections, and private rooftop buyouts up to 450 guests.',
  },
]

const LIGHTING_PRESETS = {
  sunset: {
    label: 'Golden Hour (6 PM)',
    kelvin: '2700K Warm Amber',
    note: 'Open pergola, sunset skyline light, and warm patio tones for early evening guests.',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.28) 0%, rgba(212,175,55,0.14) 55%, rgba(0,0,0,0.7) 100%)',
    border: 'rgba(245,158,11,0.45)',
  },
  dusk: {
    label: 'Evening Lounge (9 PM)',
    kelvin: '2200K Deep Gold',
    note: 'Dimmed table glow as dinner bites wrap up and the first DJ set builds inside.',
    gradient: 'linear-gradient(135deg, rgba(217,119,6,0.24) 0%, rgba(180,83,9,0.16) 55%, rgba(10,10,15,0.85) 100%)',
    border: 'rgba(217,119,6,0.45)',
  },
  midnight: {
    label: 'Late Night (12 AM)',
    kelvin: '1800K Crimson & LED',
    note: 'Low booth lighting paired with overhead LED ceiling movement for peak-hour DJ sets.',
    gradient: 'linear-gradient(135deg, rgba(220,38,38,0.25) 0%, rgba(212,175,55,0.18) 50%, rgba(5,5,10,0.9) 100%)',
    border: 'rgba(220,38,38,0.45)',
  },
} as const

export default function AboutClient({
  testimonials = [],
}: {
  testimonials?: TestimonialItem[]
}) {
  const [activeSpace, setActiveSpace] = useState(spaces[0].id)
  const [dressCodeTab, setDressCodeTab] = useState<'celebrated' | 'restricted'>('celebrated')
  const [lightingMode, setLightingMode] = useState<'sunset' | 'dusk' | 'midnight'>('sunset')

  const activeLighting = LIGHTING_PRESETS[lightingMode]
  const featuredReviews = testimonials
    .filter(
      (t) =>
        !/\b(drinks?|cocktails?|liquors?|spirits?|bottles?|alcohol|tequila|hookah|happy\s+hour|bartenders?|shots?)\b/i.test(
          t.quote || ''
        )
    )
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-black pt-20 sm:pt-24 pb-0 relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] bg-[#D4AF37]/10 blur-[180px] rounded-full" />
        <div className="absolute top-1/3 -right-60 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[160px] rounded-full" />
        <div className="absolute bottom-1/4 -left-60 w-[600px] h-[600px] bg-[#D4AF37]/5 blur-[180px] rounded-full" />
      </div>

      {/* ========================================================================= */}
      {/* 1. VIDEO HERO */}
      {/* ========================================================================= */}
      <section className="relative min-h-[90dvh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden z-10">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/private_page/5.jpeg"
            preload="metadata"
            className="w-full h-full object-cover scale-105"
            style={{ opacity: 0.5, filter: 'brightness(1.1) contrast(1.05) saturate(1.2)' }}
          >
            <source src="/vids/vid.mp4" type="video/mp4" />
          </video>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 40%, #050505 100%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-screen"
            style={{ backgroundImage: `url("${INLINE_NOISE_DATA_URI}")` }}
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto pt-10 pb-16">
          <div
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] mb-6"
            style={{
              background: 'rgba(0,0,0,0.6)',
              border: '1px solid rgba(212,175,55,0.4)',
              color: '#D4AF37',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping" />
            <span>OPENED 2022 • 606 DENNIS ST • MIDTOWN HOUSTON</span>
          </div>

          <h1
            className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.05] mb-6"
            style={{ textShadow: '0 4px 30px rgba(0,0,0,0.95)' }}
          >
            Inside <br />
            <span className="gold-gradient-text">Reset HTX</span>
          </h1>

          <p
            className="font-sans text-zinc-200 text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light mb-8"
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}
          >
            An open-air Midtown rooftop and indoor sound lounge built for kitchen dining, clear Void audio, and Downtown Houston views.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/reset-booking"
              className="w-full sm:w-auto btn-gold-shimmer px-9 py-3.5 font-bold uppercase tracking-[0.18em] text-[11px] rounded-full text-center flex items-center justify-center gap-2"
            >
              <span>Book Tickets or VIP</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/private-events"
              className="w-full sm:w-auto px-9 py-3.5 font-bold uppercase tracking-[0.18em] text-[11px] rounded-full text-white/90 hover:text-[#D4AF37] text-center transition-colors"
              style={{
                background: 'rgba(10,10,12,0.7)',
                border: '1px solid rgba(255,255,255,0.15)',
                backdropFilter: 'blur(12px)',
              }}
            >
              Private Buyouts &amp; Spaces
            </Link>
          </div>

          <div className="hidden md:flex items-center justify-center gap-4 mt-16 pt-8 border-t border-white/10 text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            <a href="#manifesto" className="hover:text-[#D4AF37] transition-colors">
              01. Our Story
            </a>
            <span className="text-zinc-600">•</span>
            <a href="#spaces" className="hover:text-[#D4AF37] transition-colors">
              02. The Spaces
            </a>
            <span className="text-zinc-600">•</span>
            <a href="#sensory" className="hover:text-[#D4AF37] transition-colors">
              03. Sound &amp; Kitchen
            </a>
            <span className="text-zinc-600">•</span>
            <a href="#chronicle" className="hover:text-[#D4AF37] transition-colors">
              04. Timeline
            </a>
            <span className="text-zinc-600">•</span>
            <a href="#etiquette" className="hover:text-[#D4AF37] transition-colors">
              05. House Rules
            </a>
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="w-full max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/10 shadow-2xl relative z-10 mb-8">
          <div className="text-center p-3 border-r border-white/5">
            <div className="text-[#D4AF37] font-heading text-2xl sm:text-3xl font-bold">6,900</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-zinc-400 font-sans mt-0.5">
              Sq Ft Indoor + Patio
            </div>
          </div>
          <div className="text-center p-3 md:border-r border-white/5">
            <div className="text-[#D4AF37] font-heading text-2xl sm:text-3xl font-bold">450 CAP</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-zinc-400 font-sans mt-0.5">
              Full Venue Buyouts
            </div>
          </div>
          <div className="text-center p-3 border-r border-white/5">
            <div className="text-[#D4AF37] font-heading text-2xl sm:text-3xl font-bold">360°</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-zinc-400 font-sans mt-0.5">
              Midtown &amp; Downtown Views
            </div>
          </div>
          <div className="text-center p-3">
            <div className="text-[#D4AF37] font-heading text-2xl sm:text-3xl font-bold">VOID</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-zinc-400 font-sans mt-0.5">
              35Hz to 20kHz Sound
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. OUR STORY */}
      {/* ========================================================================= */}
      <section
        id="manifesto"
        className="py-24 sm:py-32 px-4 sm:px-8 border-t border-white/10 bg-[#080808] relative z-10"
      >
        <div className="absolute right-10 top-1/2 -translate-y-1/2 font-heading text-[180px] sm:text-[280px] font-bold text-white/[0.02] select-none pointer-events-none tracking-tighter">
          2022
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 pb-8 border-b border-white/10 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Why We Built It</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-white tracking-tight leading-[1.05]">
                A Rooftop Built for <br />
                <span className="text-[#D4AF37]">Both Halves of the Night</span>
              </h2>
            </div>
            <p className="text-zinc-400 max-w-md font-sans text-xs sm:text-sm leading-relaxed font-light">
              &ldquo;We wanted a spot in Midtown where you could enjoy sunset views on the patio without shouting, then step inside when the DJ turns the room up.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-5 text-zinc-300 font-sans text-sm sm:text-base leading-relaxed font-light">
              <p className="text-lg sm:text-xl text-white font-serif italic border-l-2 border-[#D4AF37] pl-5 py-1">
                Reset HTX opened in summer 2022 at 606 Dennis St, right where Midtown looks straight into the Downtown Houston skyline.
              </p>

              <p>
                Most nights out in Houston force a tradeoff: either sit somewhere quiet with zero energy, or pack into a loud club where blown-out speakers make talking impossible.
              </p>

              <p>
                We laid out Reset as two connected rooms so you do not have to pick one or the other. Step onto <span className="text-white font-medium">The Skyline Terrace</span> for fresh air, skyline views, and patio dining, or head inside <span className="text-white font-medium">The Obsidian Sound Salon</span> where fluted wood walls and Void speakers keep the music punchy and clear.
              </p>

              <p>
                From Wednesday Patio Hours at 4 PM to packed Friday and Saturday DJ sets, our kitchen, hosts, and floor crew run the room the same way every night: warm hospitality, great food, and good music.
              </p>

              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-8">
                <div>
                  <div className="font-heading text-lg font-bold text-white tracking-wider uppercase">
                    Reset HTX Team
                  </div>
                  <div className="text-xs text-[#D4AF37] font-sans tracking-widest uppercase mt-0.5">
                    606 Dennis St Ste 200, Houston, TX
                  </div>
                </div>
                <div className="h-8 w-[1px] bg-white/10 hidden sm:block" />
                <div className="flex items-center gap-3 text-xs tracking-wider text-zinc-400 font-mono">
                  <span>GPS // 29°44&apos;47.2&quot;N</span>
                  <span>95°22&apos;40.8&quot;W</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative h-[420px] sm:h-[480px] w-full rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-[0_20px_60px_rgba(0,0,0,0.8)] group">
                  <Image
                    src="/images/venue/reset-lounge-bar-sweep.webp"
                    alt="Full view of the Reset HTX indoor lounge in Midtown Houston"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold mb-1">
                      606 Dennis St Ste 200
                    </div>
                    <div className="font-heading text-xl font-bold text-white">
                      Sunset Patio Into Late-Night Lounge
                    </div>
                  </div>
                </div>

                <div className="absolute -top-6 right-3 sm:-right-4 z-20 w-52 sm:w-60 p-4 rounded-2xl bg-black/85 backdrop-blur-xl border border-white/15 shadow-2xl hidden sm:block">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                      <Volume2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white uppercase">Clean Club Sound</div>
                      <div className="text-[9px] text-[#D4AF37] uppercase">Void Audio</div>
                    </div>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-snug">
                    Tuned so you feel the low end on the floor without yelling across your booth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE VENUE SPACES NAVIGATOR */}
      {/* ========================================================================= */}
      <section id="spaces" className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>6,900 Sq Ft Layout</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-white tracking-tight">
            The Spaces
          </h2>
          <p className="text-zinc-400 text-xs sm:text-base font-sans mt-4 font-light">
            Three connected areas you can enjoy on a night out or reserve individually for private groups.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            {spaces.map((space) => {
              const isActive = activeSpace === space.id
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setActiveSpace(space.id)}
                  className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center gap-2.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37] text-black shadow-[0_0_25px_rgba(212,175,55,0.4)] scale-105'
                      : 'bg-zinc-900/80 text-zinc-400 hover:text-white border border-white/10 hover:border-white/30'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-black' : 'bg-[#D4AF37]'}`} />
                  <span>{space.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* All 3 Spaces Rendered in SSR DOM (CSS Visibility Toggle for SEO & AI Crawlers) */}
        {spaces.map((space) => {
          const isVisible = activeSpace === space.id
          return (
            <div
              key={space.id}
              className={
                isVisible
                  ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-zinc-950/90 border border-white/10 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden animate-in fade-in duration-300'
                  : 'hidden'
              }
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 blur-[130px] pointer-events-none" />

              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                    {space.badge}
                  </span>
                  <span className="text-zinc-400 text-xs font-mono">{space.tag}</span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-white tracking-tight">
                  {space.name}
                </h3>

                <p className="text-zinc-300 font-sans text-sm sm:text-base leading-relaxed font-light">
                  {space.subtitle}
                </p>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/10 text-xs font-sans">
                  <div>
                    <span className="text-zinc-400 uppercase tracking-wider block text-[10px]">
                      Capacity
                    </span>
                    <span className="font-heading text-lg font-bold text-white mt-0.5 block">
                      {space.capacity}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 uppercase tracking-wider block text-[10px]">
                      Area
                    </span>
                    <span className="font-heading text-lg font-bold text-white mt-0.5 block">
                      {space.sqft}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 uppercase tracking-wider block text-[10px]">
                      Sound Profile
                    </span>
                    <span className="font-heading text-base font-bold text-[#D4AF37] mt-0.5 block">
                      {space.soundRating}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 uppercase tracking-wider block text-[10px]">
                      Lighting
                    </span>
                    <span className="font-heading text-base font-bold text-white mt-0.5 block">
                      {space.lighting}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  {space.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    href="/reset-booking"
                    className="px-8 py-3.5 bg-[#D4AF37] hover:bg-white text-black font-bold uppercase tracking-[0.2em] text-xs rounded-full transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                  >
                    Book a Table
                  </Link>
                  <Link
                    href="/private-events"
                    className="px-8 py-3.5 border border-white/20 hover:border-[#D4AF37] hover:text-[#D4AF37] text-white font-bold uppercase tracking-[0.2em] text-xs rounded-full transition-all"
                  >
                    Rent This Space
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 relative h-[380px] sm:h-[480px] w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl group">
                <Image
                  src={space.image}
                  alt={`${space.name} at Reset HTX in Midtown Houston`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-white font-mono">
                  606 Dennis St Ste 200
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-zinc-300">
                  <span className="text-[#D4AF37] font-bold uppercase tracking-widest">
                    Reset HTX Midtown
                  </span>
                  <span className="font-mono text-zinc-400">{space.sqft}</span>
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* ========================================================================= */}
      {/* 4. SOUND, KITCHEN, LIGHTING & SERVICE */}
      {/* ========================================================================= */}
      <section
        id="sensory"
        className="py-24 sm:py-32 bg-[#080808] border-y border-white/10 px-4 sm:px-8 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>What Sets It Apart</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-white tracking-tight">
              Sound, Kitchen &amp; Hospitality
            </h2>
            <p className="text-zinc-400 text-xs sm:text-base font-sans mt-4 font-light">
              Four things we pay close attention to every night we open the doors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pillar 1: Sound */}
            <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950 border border-zinc-800/80 hover:border-[#D4AF37]/60 transition-all group flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 blur-[90px] pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                    <Music2 className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                    01 // SOUND
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  Void-Tuned Room Acoustics
                </h3>

                <p className="text-zinc-400 text-sm font-sans leading-relaxed font-light mb-6">
                  Instead of cranking loud speakers until your ears ring, our indoor room uses fluted walnut wall treatment and Void line-array tuning. You get warm low end from 35Hz to 120Hz on the floor while still hearing your friends at your booth.
                </p>

                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 flex items-center justify-between gap-1.5 h-16">
                  {[40, 65, 30, 85, 55, 95, 70, 45, 90, 60, 35, 80, 50, 75, 40, 88, 60, 30, 70, 95, 45].map(
                    (h, idx) => (
                      <div
                        key={idx}
                        className="w-1.5 bg-gradient-to-t from-[#D4AF37]/40 to-[#D4AF37] rounded-full transition-all duration-300"
                        style={{ height: `${h}%` }}
                      />
                    )
                  )}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                <span>Void &amp; Line-Array System</span>
                <span className="text-[#D4AF37] font-mono">35Hz to 20kHz Balanced</span>
              </div>
            </div>

            {/* Pillar 2: Rooftop Kitchen */}
            <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950 border border-zinc-800/80 hover:border-[#D4AF37]/60 transition-all group flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 blur-[90px] pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                    <Utensils className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                    02 // THE KITCHEN
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  Fresh Kitchen &amp; Shareable Plates
                </h3>

                <p className="text-zinc-400 text-sm font-sans leading-relaxed font-light mb-6">
                  Our kitchen prepares shareable small plates, sliders, wings, and late-night favorites made fresh to order for your table or group event. Full menu options are available in venue.
                </p>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-black/60 border border-white/5">
                    <div className="text-[#D4AF37] font-bold text-xs uppercase">Made Fresh</div>
                    <div className="text-[10px] text-zinc-400 mt-0.5">To-Order Kitchen</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/60 border border-white/5">
                    <div className="text-[#D4AF37] font-bold text-xs uppercase">Shareable</div>
                    <div className="text-[10px] text-zinc-400 mt-0.5">Small Plates</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/60 border border-white/5">
                    <div className="text-[#D4AF37] font-bold text-xs uppercase">Group Ready</div>
                    <div className="text-[10px] text-zinc-400 mt-0.5">Event Catering</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                <span>Rooftop Kitchen</span>
                <span className="text-[#D4AF37] font-mono">Full Menu In Venue</span>
              </div>
            </div>

            {/* Pillar 3: Lighting & Roof */}
            <div
              className="p-8 sm:p-10 rounded-3xl bg-zinc-950 border transition-all group flex flex-col justify-between shadow-2xl relative overflow-hidden"
              style={{ borderColor: activeLighting.border }}
            >
              <div
                className="absolute inset-0 pointer-events-none transition-all duration-500"
                style={{ background: activeLighting.gradient }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                    <Sun className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                    03 // MOOD
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  Sunset to Late-Night Lighting
                </h3>

                <p className="text-zinc-300 text-sm font-sans leading-relaxed font-light mb-5">
                  Overhead, our retractable pergola and dim-to-warm fixtures shift naturally as the evening moves along, dropping from golden 2700K sunset light into deep 1800K booth lighting and music-synced ceiling LEDs after midnight.
                </p>

                <div className="flex items-center justify-between p-2 rounded-2xl bg-black/70 border border-white/10 gap-2 mb-3">
                  {(['sunset', 'dusk', 'midnight'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setLightingMode(mode)}
                      className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        lightingMode === mode
                          ? 'bg-[#D4AF37] text-black'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {LIGHTING_PRESETS[mode].label}
                    </button>
                  ))}
                </div>

                <div className="px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs text-zinc-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span>{activeLighting.note}</span>
                  <span className="text-[#D4AF37] font-mono shrink-0">{activeLighting.kelvin}</span>
                </div>
              </div>

              <div className="relative z-10 mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-300">
                <span>DMX Room Controls</span>
                <span className="text-[#D4AF37] font-mono">1800K to 2700K Range</span>
              </div>
            </div>

            {/* Pillar 4: Service */}
            <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950 border border-zinc-800/80 hover:border-[#D4AF37]/60 transition-all group flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 blur-[90px] pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                    <HeartHandshake className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                    04 // SERVICE
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  Attentive Crew, Zero Attitude
                </h3>

                <p className="text-zinc-400 text-sm font-sans leading-relaxed font-light mb-6">
                  Great venues come down to how people treat you at the door and at your table. From valet drop-off on Dennis St to our hosts, kitchen staff, and VIP servers, our crew keeps check-in smooth and your section taken care of all night.
                </p>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Dedicated servers assigned to every booked VIP booth</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Attentive, respectful floor security keeping the room comfortable</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Door-side valet parking right at 606 Dennis St ($15, or $10 on Wednesdays 4 to 8 PM)</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                <span>VIP &amp; Floor Team</span>
                <span className="text-[#D4AF37] font-mono">Midtown Hospitality</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. TIMELINE */}
      {/* ========================================================================= */}
      <section
        id="chronicle"
        className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto relative z-10"
      >
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>Since 2021</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase text-white tracking-tight">
            How We Got Here
          </h2>
          <p className="text-zinc-400 text-xs sm:text-base font-sans mt-4 font-light">
            From early blueprints on Dennis St to five nights a week above Midtown Houston.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {milestones.map((item, idx) => (
            <div
              key={item.year}
              className="p-8 rounded-3xl bg-zinc-950/80 border border-zinc-800/90 hover:border-[#D4AF37]/50 transition-all flex flex-col justify-between shadow-xl group hover:-translate-y-2 relative"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-heading text-3xl sm:text-4xl font-bold text-[#D4AF37] group-hover:scale-105 transition-transform">
                    {item.year}
                  </span>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                    {item.season}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {item.title}
                </h3>

                <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                <span>STEP 0{idx + 1}</span>
                <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. REAL APPROVED GUEST REVIEWS (FROM SUPABASE) */}
      {/* ========================================================================= */}
      {featuredReviews.length > 0 && (
        <section className="py-24 bg-[#080808] border-y border-white/10 relative z-10 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold mb-2">
                Verified Guests
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold uppercase text-white">
                What Guests Are Saying
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredReviews.map((review) => {
                const author = (review.author_name || 'Guest').trim() || 'Guest'
                return (
                  <div
                    key={review.id}
                    className="p-8 rounded-3xl bg-black/60 border border-white/10 flex flex-col justify-between relative shadow-xl hover:border-[#D4AF37]/40 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex text-[#D4AF37] text-xs">
                          {Array.from({ length: review.rating || 5 }).map((_, i) => (
                            <span key={i}>&#9733;</span>
                          ))}
                        </div>
                        <span className="text-3xl font-serif text-[#D4AF37]/40 leading-none select-none">
                          &ldquo;
                        </span>
                      </div>
                      <p className="text-zinc-300 font-sans text-sm sm:text-base leading-relaxed italic mb-6">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <div className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                        {author}
                      </div>
                      <div className="text-[10px] text-[#D4AF37] uppercase tracking-widest font-mono mt-0.5">
                        {review.author_role || 'Reset HTX Guest'}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 7. HOUSE RULES & ENTRY GUIDE */}
      {/* ========================================================================= */}
      <section
        id="etiquette"
        className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto relative z-10"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none opacity-5">
          <Image
            src="/logos/r_logo.png"
            alt="Reset HTX Logo Watermark"
            width={550}
            height={550}
            className="w-[550px] h-auto"
          />
        </div>

        <div className="relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Good to Know Before You Come</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase text-white tracking-tight">
              House Rules &amp; Entry
            </h2>
            <p className="text-zinc-400 text-xs sm:text-base font-sans mt-4 font-light">
              A few straightforward guidelines so everyone has a safe, relaxed night out.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Card 1: Dress Code */}
            <div className="bg-zinc-950/90 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-between shadow-2xl hover:border-[#D4AF37]/50 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-2xl border border-[#D4AF37]/30 text-[#D4AF37]">
                    <Shirt className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                    UPSCALE CHIC
                  </span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase text-white mb-2">
                  Dress Code
                </h3>
                <p className="text-zinc-400 text-xs font-sans mb-6 font-light">
                  Put-together evening wear is required, and gentlemen need pants or dark denim after 9 PM.
                </p>

                <div className="flex rounded-xl bg-black/60 p-1 border border-white/10 mb-5">
                  <button
                    type="button"
                    onClick={() => setDressCodeTab('celebrated')}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      dressCodeTab === 'celebrated' ? 'bg-[#D4AF37] text-black' : 'text-zinc-400'
                    }`}
                  >
                    Welcome
                  </button>
                  <button
                    type="button"
                    onClick={() => setDressCodeTab('restricted')}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      dressCodeTab === 'restricted'
                        ? 'bg-red-950/80 text-red-300 border border-red-800/40'
                        : 'text-zinc-400'
                    }`}
                  >
                    Not Allowed
                  </button>
                </div>

                <div
                  className={
                    dressCodeTab === 'celebrated' ? 'space-y-2.5 text-xs text-zinc-300' : 'hidden'
                  }
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Evening dresses, jumpsuits, and sharp two-piece sets</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Collared shirts, fitted tees with blazers, and dark denim</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Clean lifestyle or designer sneakers and dress shoes</span>
                  </div>
                </div>
                <div
                  className={
                    dressCodeTab === 'restricted' ? 'space-y-2.5 text-xs text-zinc-300' : 'hidden'
                  }
                >
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>Sweatpants, tracksuits, gym shorts, or workout gear</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>Sports jerseys, sleeveless undershirts, or overly baggy clothes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>Flip-flops, house slides, or worn-out running shoes</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                <span>DOOR DISCRETION APPLIES</span>
                <Link href="/dress-code" className="text-[#D4AF37] hover:underline">
                  Full Guide -&gt;
                </Link>
              </div>
            </div>

            {/* Card 2: 21+ ID */}
            <div className="bg-zinc-950/90 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-between shadow-2xl hover:border-[#D4AF37]/50 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-2xl border border-[#D4AF37]/30 text-[#D4AF37]">
                    <IdCard className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                    PHYSICAL ID ONLY
                  </span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase text-white mb-2">
                  21+ Entry
                </h3>
                <p className="text-zinc-400 text-xs font-sans mb-6 font-light">
                  Reset HTX is strictly 21 and up. Every guest needs a physical government photo ID at the door.
                </p>

                <div className="space-y-3 text-xs text-zinc-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Valid US Driver&apos;s License or State ID</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Valid US or Foreign Passport</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Valid US Military Photo ID</span>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] mt-4">
                    Phone photos, screenshots, paper receipts, or expired IDs cannot be accepted under Texas TABC law.
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 text-[11px] text-zinc-400 font-mono">
                TEXAS TABC REQUIREMENT
              </div>
            </div>

            {/* Card 3: Arrival & Valet */}
            <div className="bg-zinc-950/90 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-between shadow-2xl hover:border-[#D4AF37]/50 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-2xl border border-[#D4AF37]/30 text-[#D4AF37]">
                    <Car className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                    606 DENNIS ST
                  </span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase text-white mb-2">
                  Parking &amp; Arrival
                </h3>
                <p className="text-zinc-400 text-xs font-sans mb-6 font-light">
                  Pull right up to our front entrance on Dennis St in Midtown for valet or rideshare drop-off.
                </p>

                <div className="space-y-3 text-xs text-zinc-300">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>606 Dennis St Ste 200, Houston, TX 77006</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Car className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Door Valet: $15 regular, or $10 on Wednesdays 4 to 8 PM</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Easy Uber and Lyft pickup right out front</span>
                  </div>
                </div>

                <a
                  href={VERIFIED_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-[#D4AF37] hover:text-black border border-white/10 text-xs font-bold uppercase tracking-wider text-white transition-all w-full justify-center"
                >
                  <span>Open In Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 text-[11px] text-zinc-400 font-mono">
                DOOR VALET AVAILABLE
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] hover:text-white transition-colors"
            >
              <span>Have questions about VIP minimums or cover? Read our FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. CLOSING CTA */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-[#080808] to-black border-t border-white/10 text-center px-4 sm:px-6 relative overflow-hidden z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-[#D4AF37]/15 blur-[180px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/35 text-[#D4AF37] text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>See You Upstairs</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold uppercase mb-6 tracking-tight font-heading text-white">
            Spend Your Night <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F6E8B1] to-[#D4AF37]">
              Above Midtown
            </span>
          </h2>

          <p className="text-sm sm:text-lg md:text-xl text-zinc-300 font-sans leading-relaxed mb-12 max-w-2xl mx-auto font-light text-balance">
            Lock in a VIP table for the weekend, plan a private buyout for your group, or check who is spinning this week.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/reset-booking"
              className="w-full sm:w-auto px-10 py-4 bg-[#D4AF37] hover:bg-white text-black font-bold uppercase tracking-[0.25em] text-xs rounded-full transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(212,175,55,0.4)] text-center"
            >
              Book VIP or Tickets
            </Link>
            <Link
              href="/private-events"
              className="w-full sm:w-auto px-10 py-4 border border-white/25 hover:border-[#D4AF37] hover:text-[#D4AF37] text-white font-bold uppercase tracking-[0.25em] text-xs rounded-full transition-all text-center backdrop-blur-md hover:bg-white/5"
            >
              Plan a Private Event
            </Link>
            <Link
              href="/events"
              className="w-full sm:w-auto px-10 py-4 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white font-bold uppercase tracking-[0.25em] text-xs rounded-full transition-all text-center border border-white/10"
            >
              Events Calendar
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
