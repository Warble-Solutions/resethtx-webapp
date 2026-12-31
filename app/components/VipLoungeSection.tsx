'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Crown, Flame, ArrowRight, CheckCircle2, Users } from 'lucide-react'
import { useInquire } from '../context/InquireContext'

const VIP_SECTIONS = [
  {
    suite: '01',
    name: 'Skyline Terrace Booth',
    tagline: 'Open-Air Downtown Views',
    capacity: '8-12 Guests',
    minSpend: 'From $275 Min · $200 Sun',
    image: '/images/venue/reset-indoor-outdoor-patio.webp',
    popular: false,
    description:
      'Set along our open-air Midtown terrace looking toward Downtown Houston, with comfortable lounge seating under our motorized pergola.',
    perks: [
      'Direct Downtown Houston skyline views',
      'Dedicated table server & VIP host',
      'Priority check-in for your entire group',
      'Fresh kitchen plates served to your booth',
    ],
    actionText: 'Reserve Terrace',
    href: '/reset-booking',
  },
  {
    suite: '02',
    name: 'DJ Booth & Dance Floor VIP',
    tagline: 'Front-Row Sound & Energy',
    capacity: '8-10 Guests',
    minSpend: 'From $275 Min · Prime Sightlines',
    image: '/images/venue/reset-dj-booth-led.webp',
    popular: true,
    badge: 'MOST POPULAR',
    description:
      'Right beside the illuminated RESET DJ booth inside our climate-controlled sound room. Plush velvet seating, clear Void audio, and nonstop energy.',
    perks: [
      'Front-row sightlines to our nightly DJs',
      'Climate-controlled indoor sound salon',
      'Dedicated table server & security oversight',
      'Easy online date & section selection',
    ],
    actionText: 'Reserve DJ Section',
    href: '/reset-booking',
  },
  {
    suite: '03',
    name: 'Birthday & Group Mezzanine',
    tagline: 'Raised Group Celebrations',
    capacity: '10-15 Guests',
    minSpend: 'Custom Group Packages',
    image: '/images/venue/reset-vip-platforms.webp',
    popular: false,
    description:
      'Raised VIP platforms designed for birthdays, promotions, and big nights out, complete with custom LED signage and dedicated host coordination.',
    perks: [
      'Custom LED celebration signage on request',
      'Raised view overlooking the entire room',
      'Smooth host check-in with zero door guesswork',
      'Direct planning with our events team',
    ],
    actionText: 'Book Celebration',
    href: '/contact',
  },
]

const VIP_JOURNEY = [
  {
    step: '01',
    title: 'Pick Your Section',
    desc: 'Choose your date and select from our Patio, Lounge, Dance Floor, or DJ Booth sections online.',
  },
  {
    step: '02',
    title: 'Smooth Arrival',
    desc: 'Pull right up to door-side valet at 606 Dennis St and check in directly with our VIP host desk.',
  },
  {
    step: '03',
    title: 'Ready When You Arrive',
    desc: 'Your booth is held and set up for your party with dedicated servers watching your section all night.',
  },
  {
    step: '04',
    title: 'Stay Through 2 AM',
    desc: 'Order late-night kitchen plates and enjoy the DJ lineup without giving up your home base.',
  },
]

const SECTION_HIGHLIGHTS = [
  { name: 'Skyline Patio', category: '8 Sections', note: 'Open-Air Views' },
  { name: 'Dance Floor VIP', category: '4 Sections', note: 'Center Energy' },
  { name: 'Indoor Lounge', category: '3 Sections', note: 'Velvet Booths' },
  { name: 'DJ Booth Front', category: '2 Sections', note: 'Prime Sightlines' },
  { name: 'Wed, Thu & Sun', category: 'Special Perk', note: '$0 Booking Fee' },
  { name: 'Door-Side Valet', category: '606 Dennis St', note: '$15 ($10 Wed 4-8P)' },
]

export default function VipLoungeSection() {
  const { openInquiry } = useInquire()

  return (
    <section className="relative overflow-hidden bg-[#040406] py-24 sm:py-32 border-t border-[#D4AF37]/20">
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[400px] bg-[#D4AF37]/7 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[350px] bg-amber-500/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* --- 1. EDITORIAL HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] mb-4"
            style={{
              background: 'rgba(0,0,0,0.65)',
              border: '1px solid rgba(212,175,55,0.45)',
              color: '#F5E6BE',
              backdropFilter: 'blur(12px)',
            }}
          >
            <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-mono text-[#E5C158]">
              CHAPTER // 05 · VIP SECTIONS
            </span>
          </div>

          <h2
            className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black uppercase tracking-tight text-white leading-[1.05]"
            style={{ textShadow: '0 4px 20px rgba(0,0,0,0.9)' }}
          >
            Lock In Your Night,
            <br />
            <span className="gold-gradient-text-bright">Reserve a VIP Section</span>
          </h2>

          <p className="mt-4 text-zinc-100 font-sans text-sm sm:text-base lg:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            Raised velvet booths, open-air skyline tables, and dedicated host service. Pick your section online for Wednesday through Sunday nights in Midtown Houston.
          </p>
        </div>

        {/* --- 2. 3-COLUMN VIP TABLE SHOWCASE (CENTER ELEVATED) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-20">
          {VIP_SECTIONS.map((sec, idx) => (
            <div
              key={idx}
              className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-500 relative group ${
                sec.popular
                  ? 'lg:-translate-y-4 shadow-[0_20px_50px_rgba(212,175,55,0.2)]'
                  : 'hover:-translate-y-2 shadow-2xl'
              }`}
              style={{
                background: sec.popular
                  ? 'linear-gradient(155deg, rgba(20,20,26,0.98) 0%, rgba(10,10,14,0.99) 100%)'
                  : 'linear-gradient(145deg, rgba(14,14,18,0.95) 0%, rgba(7,7,9,0.98) 100%)',
                border: sec.popular
                  ? '2px solid rgba(212,175,55,0.6)'
                  : '1px solid rgba(212,175,55,0.25)',
                backdropFilter: 'blur(30px)',
              }}
            >
              <div
                className={`absolute top-0 left-0 right-0 h-[2.5px] ${
                  sec.popular
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#FFF0C2] to-[#D4AF37]'
                    : 'bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent group-hover:via-[#D4AF37]'
                }`}
              />

              {sec.popular && (
                <div className="bg-gradient-to-r from-[#D4AF37] via-[#F3D368] to-[#D4AF37] text-black text-center py-1.5 px-4 text-[10px] font-mono font-black uppercase tracking-[0.25em] shadow-lg flex items-center justify-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 fill-black" />
                  <span>{sec.badge}</span>
                </div>
              )}

              <div className="relative h-60 sm:h-64 w-full overflow-hidden">
                <Image
                  src={sec.image}
                  alt={sec.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{ filter: 'brightness(1.05) contrast(1.03) saturate(1.08)' }}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d11] via-[#0d0d11]/30 to-transparent" />

                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#D4AF37]/40 text-[#E5C158] text-[10px] font-mono font-bold uppercase tracking-wider">
                  <span>SECTION // {sec.suite}</span>
                </div>

                <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-zinc-200 text-[10px] font-mono font-semibold">
                  <Users className="w-3 h-3 text-[#D4AF37]" />
                  <span>{sec.capacity}</span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#E5C158] font-bold">
                    {sec.tagline}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase text-white tracking-wide mb-2 group-hover:text-[#D4AF37] transition-colors">
                    {sec.name}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-zinc-200 font-normal leading-relaxed mb-4">
                    {sec.description}
                  </p>

                  <div
                    className="p-3 rounded-xl mb-5 flex items-center justify-between"
                    style={{
                      background: 'rgba(0,0,0,0.6)',
                      border: '1px solid rgba(212,175,55,0.25)',
                    }}
                  >
                    <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">
                      Minimum
                    </span>
                    <span className="font-heading font-extrabold text-xs sm:text-sm text-[#F5E6BE]">
                      {sec.minSpend}
                    </span>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-white/10">
                    {sec.perks.map((p, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs text-zinc-200">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10">
                  {sec.actionText === 'Book Celebration' ? (
                    <button
                      type="button"
                      onClick={() => openInquiry()}
                      className="w-full btn-gold-shimmer py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{sec.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <Link
                      href={sec.href}
                      className={`w-full py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 transition-all ${
                        sec.popular
                          ? 'btn-gold-shimmer shadow-lg'
                          : 'bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black border border-white/15 hover:border-[#D4AF37]'
                      }`}
                    >
                      <span>{sec.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- 3. THE VIP EXPERIENCE TIMELINE RIBBON --- */}
        <div
          className="p-8 sm:p-10 rounded-3xl mb-16 relative overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, rgba(14,14,18,0.95) 0%, rgba(8,8,10,0.98) 100%)',
            border: '1px solid rgba(212,175,55,0.3)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#E5C158] font-bold block mb-1">
                HOW IT WORKS
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase text-white tracking-wide">
                Your Night as a VIP Table Guest
              </h3>
            </div>
            <Link
              href="/dress-code"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#D4AF37] hover:text-white transition-colors"
            >
              <span>View Dress Code &amp; 21+ Rules</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {VIP_JOURNEY.map((j, i) => (
              <div key={i} className="relative">
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="font-heading font-black text-2xl text-[#D4AF37]/50">
                    {j.step}
                  </span>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-[#D4AF37]/40 to-transparent" />
                </div>
                <h4 className="font-heading text-base font-bold uppercase text-white mb-1.5">
                  {j.title}
                </h4>
                <p className="font-sans text-xs text-zinc-300 font-normal leading-relaxed">
                  {j.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* --- 4. VIP FLOOR HIGHLIGHTS STRIP --- */}
        <div
          className="p-7 sm:p-9 rounded-3xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8"
          style={{
            background:
              'linear-gradient(145deg, rgba(16,16,22,0.95) 0%, rgba(9,9,12,0.98) 100%)',
            border: '1px solid rgba(212,175,55,0.3)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.75)',
          }}
        >
          <div className="w-full lg:max-w-xs shrink-0">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#E5C158] font-bold block mb-1">
              17 VIP SECTIONS ACROSS BOTH SPACES
            </span>
            <h4 className="font-heading text-xl font-bold uppercase text-white mb-2">
              Find Your Section
            </h4>
            <p className="text-xs text-zinc-300 font-sans leading-relaxed">
              VIP sections start at a $275 minimum Wednesday through Saturday and $200 on Sundays. Pick your exact booth online in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
            {SECTION_HIGHLIGHTS.map((b, bIdx) => (
              <div
                key={bIdx}
                className="p-3.5 rounded-2xl"
                style={{
                  background: 'rgba(0,0,0,0.6)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <p className="text-[10px] font-mono uppercase text-[#E5C158] font-semibold">
                  {b.category}
                </p>
                <p className="font-heading text-sm font-bold text-white uppercase truncate">
                  {b.name}
                </p>
                <p className="text-[10px] text-zinc-400 font-sans mt-0.5">{b.note}</p>
              </div>
            ))}
          </div>

          <div className="shrink-0 w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/reset-booking"
              className="btn-gold-shimmer py-3.5 px-8 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-center"
            >
              <span>Book Table</span>
            </Link>
            <Link
              href="/faq"
              className="py-3 px-6 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-center text-white hover:text-[#D4AF37] border border-white/20 hover:border-[#D4AF37] transition-all bg-black/60"
            >
              <span>VIP FAQs</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
