'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Shirt,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  IdCard,
  HelpCircle,
  Sun,
  Moon,
  ChevronDown,
} from 'lucide-react'
import { DRESS_CODE_FAQS } from '@/lib/schemas'

export default function DressCodeClient() {
  const [activeTab, setActiveTab] = useState<'all' | 'encouraged' | 'prohibited'>('all')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const encouragedLadies = [
    'Cocktail dresses, midi or evening dresses, and sharp jumpsuits',
    'Matching two-piece sets, tailored separates, and dressy tops',
    'Tailored trousers, clean dark denim, and evening skirts',
    'Heels, dress sandals, ankle boots, or clean designer sneakers',
  ]

  const encouragedGentlemen = [
    'Collared button-downs, polos, fitted knitwear, or crisp tees under a jacket',
    'Sport coats, blazers, and clean structured jackets',
    'Slacks, chinos, and clean dark-wash jeans without heavy rips',
    'Loafers, Chelsea boots, dress shoes, and clean lifestyle or designer sneakers',
  ]

  const prohibitedItems = [
    {
      title: 'Gym & Workout Gear',
      desc: 'Sweatpants, athletic joggers, basketball or gym shorts, tracksuits, and compression wear.',
    },
    {
      title: 'Sports Jerseys',
      desc: 'Team jerseys (NFL, NBA, MLB, soccer), warm-up tops, and sleeveless athletic tanks.',
    },
    {
      title: 'Flip-Flops & Slides',
      desc: 'Rubber flip-flops, house slides, pool sandals, foam clogs (Crocs), and beat-up running shoes.',
    },
    {
      title: 'Overly Baggy or Sagging Pants',
      desc: 'Oversized sagging pants or heavily shredded jeans worn below the waist.',
    },
    {
      title: 'Undershirts & Loungewear',
      desc: 'Plain white undershirts, ribbed muscle tanks, pajamas, or robes.',
    },
    {
      title: 'Offensive Graphics',
      desc: 'Clothing with explicit graphics, slurs, or gang-affiliated imagery.',
    },
  ]

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-black">
      {/* HERO SECTION */}
      <section className="relative pt-36 sm:pt-44 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#D4AF37]/20">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-[#D4AF37]/10 blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em]"
            style={{
              background: 'rgba(212,175,55,0.12)',
              border: '1px solid rgba(212,175,55,0.35)',
              color: '#D4AF37',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Shirt className="w-3.5 h-3.5" />
            <span>DRESS CODE &amp; ENTRY</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.05]">
            What to Wear <br />
            <span className="gold-gradient-text">at Reset HTX</span>
          </h1>

          <p className="font-sans text-zinc-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            Our dress code is Upscale Chic: put-together, comfortable, and ready for a night out in Midtown Houston. Check the quick guide below so you and your group breeze right past the door.
          </p>

          <div className="pt-2 flex flex-wrap justify-center items-center gap-3 text-xs font-mono uppercase tracking-wider text-zinc-300">
            <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[#D4AF37]/30 text-[#D4AF37]">
              &#10022; Dress Code: Upscale Chic
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
              &#10022; 21+ Physical ID Required
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
              &#10022; Door Host Discretion
            </span>
          </div>
        </div>
      </section>

      {/* INTERACTIVE TOGGLE FILTER */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-full bg-zinc-950 p-1.5 border border-[#D4AF37]/30 shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-5 sm:px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${activeTab === 'all'
                  ? 'btn-gold-shimmer text-black shadow-lg'
                  : 'text-zinc-400 hover:text-white'
                }`}
            >
              All Guidelines
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('encouraged')}
              className={`px-5 sm:px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${activeTab === 'encouraged'
                  ? 'bg-[#D4AF37] text-black font-extrabold shadow-lg'
                  : 'text-zinc-400 hover:text-white'
                }`}
            >
              What Works
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('prohibited')}
              className={`px-5 sm:px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${activeTab === 'prohibited'
                  ? 'bg-red-950 text-red-200 border border-red-800/60 shadow-lg'
                  : 'text-zinc-400 hover:text-white'
                }`}
            >
              Leave at Home
            </button>
          </div>
        </div>

        {/* GUIDELINE CARDS (Kept in SSR DOM via CSS visibility) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ENCOURAGED ATTIRE CARD */}
          <div
            className={`rounded-3xl p-7 sm:p-9 relative overflow-hidden transition-all duration-300 ${activeTab === 'prohibited'
                ? 'hidden'
                : activeTab === 'encouraged'
                  ? 'lg:col-span-2 max-w-4xl mx-auto w-full'
                  : ''
              }`}
            style={{
              background:
                'linear-gradient(145deg, rgba(20,20,24,0.9) 0%, rgba(10,10,12,0.95) 100%)',
              border: '1px solid rgba(212,175,55,0.3)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                    GOOD TO GO
                  </span>
                  <h2 className="font-heading text-2xl font-bold uppercase text-white">
                    What Works Well
                  </h2>
                </div>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-950/60 border border-emerald-700/50 text-emerald-300">
                Upscale Chic
              </span>
            </div>

            <p className="text-zinc-300 text-sm font-sans mb-7 font-light leading-relaxed">
              Think date-night or sharp cocktail-bar attire. Personal style is always welcome as long as the look is clean and put-together.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="font-heading text-sm font-bold text-[#D4AF37] uppercase tracking-wider mb-3">
                  For Women
                </h3>
                <ul className="space-y-2.5">
                  {encouragedLadies.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-xs sm:text-sm text-zinc-200 font-light"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="font-heading text-sm font-bold text-[#D4AF37] uppercase tracking-wider mb-3">
                  For Men
                </h3>
                <ul className="space-y-2.5">
                  {encouragedGentlemen.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-xs sm:text-sm text-zinc-200 font-light"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* PROHIBITED ATTIRE CARD */}
          <div
            className={`rounded-3xl p-7 sm:p-9 relative overflow-hidden transition-all duration-300 ${activeTab === 'encouraged'
                ? 'hidden'
                : activeTab === 'prohibited'
                  ? 'lg:col-span-2 max-w-4xl mx-auto w-full'
                  : ''
              }`}
            style={{
              background:
                'linear-gradient(145deg, rgba(24,14,14,0.9) 0%, rgba(12,8,8,0.95) 100%)',
              border: '1px solid rgba(220,38,38,0.3)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500/70 to-transparent" />

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-950/60 border border-red-700/50 flex items-center justify-center text-red-400">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-red-400">
                    NOT PERMITTED
                  </span>
                  <h2 className="font-heading text-2xl font-bold uppercase text-white">
                    What to Leave at Home
                  </h2>
                </div>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-red-950/80 border border-red-800/60 text-red-300">
                Checked at Door
              </span>
            </div>

            <p className="text-zinc-300 text-sm font-sans mb-7 font-light leading-relaxed">
              Our door hosts cannot admit guests wearing the items below, even with pre-purchased tickets or a VIP table reservation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prohibitedItems.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-black/40 border border-red-900/30 flex items-start gap-3"
                >
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading text-xs font-bold text-white uppercase tracking-wider mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-zinc-400 leading-snug font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-red-900/30 flex items-center gap-3 text-zinc-400 text-xs font-mono">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>Tickets and table bookings are non-refundable if entry is declined for attire.</span>
            </div>
          </div>
        </div>
      </section>

      {/* DAY VS NIGHT COMPARISON */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 text-[10px] tracking-[0.25em] uppercase font-bold mb-3">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            BY TIME OF DAY
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-white">
            Early Patio vs. <span className="gold-gradient-text">After 9 PM</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 sm:p-8 rounded-3xl bg-[#0a0a0c] border border-white/10 relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400">
                  WED HAPPY HOUR 4 PM TO 8 PM • SUN AFTERNOON
                </span>
                <h3 className="font-heading text-xl font-bold uppercase text-white">
                  Sunset Patio Hours
                </h3>
              </div>
            </div>
            <p className="text-zinc-300 text-xs sm:text-sm font-sans leading-relaxed font-light mb-5">
              Smart warm-weather patio outfits are welcome before 9:00 PM. Neat tailored shorts with a collared shirt or polo work fine for men, along with sundresses, rompers, and daytime sets for women.
            </p>
            <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 text-xs text-zinc-400 font-sans">
              <strong className="text-white font-medium">Allowed early:</strong> Tailored dress shorts, loafers, clean sneakers, and smart patio wear.
            </div>
          </div>

          <div className="p-7 sm:p-8 rounded-3xl bg-[#0a0a0c] border border-[#D4AF37]/30 relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                  WED 9 PM TO 12 AM • THU TO SAT 9 PM TO 2 AM
                </span>
                <h3 className="font-heading text-xl font-bold uppercase text-white">
                  Late-Night Lounge Hours
                </h3>
              </div>
            </div>
            <p className="text-zinc-300 text-xs sm:text-sm font-sans leading-relaxed font-light mb-5">
              After 9:00 PM, full evening dress code kicks in. Men need full-length pants, chinos, or clean dark denim (no shorts at night), and cocktail or dressy evening looks are the norm across the room.
            </p>
            <div className="p-3.5 rounded-xl bg-black/50 border border-[#D4AF37]/20 text-xs text-zinc-300 font-sans">
              <strong className="text-[#D4AF37] font-medium">Required after 9 PM:</strong> Full-length pants or dark jeans for men and evening attire.
            </div>
          </div>
        </div>
      </section>

      {/* 21+ ID BANNER */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-950 via-[#0e0e12] to-zinc-950 border border-[#D4AF37]/30 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-mono uppercase tracking-widest">
              <IdCard className="w-3.5 h-3.5" />
              <span>21+ ENTRY RULE</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold uppercase text-white">
              21+ Only With a Physical Government ID
            </h2>
            <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light font-sans">
              Reset HTX is a 21 and up venue every day we are open. Please bring a valid, unexpired physical Driver&apos;s License, State ID, Passport, or US Military ID. Under Texas TABC law, we cannot accept phone photos, screenshots, or paper temporary slips.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 text-[10px] tracking-[0.25em] uppercase font-bold mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
            COMMON QUESTIONS
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase text-white">
            Dress Code <span className="gold-gradient-text">FAQs</span>
          </h2>
        </div>

        <div className="space-y-3.5">
          {DRESS_CODE_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={faq.question}
                className="faq-item rounded-2xl border border-white/10 bg-zinc-950/70 overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02]"
                >
                  <h3 className="font-heading text-sm sm:text-base font-bold text-white">
                    {faq.question}
                  </h3>
                  <div
                    className={`w-8 h-8 rounded-full border border-white/15 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 border-[#D4AF37] text-[#D4AF37]' : 'text-zinc-400'
                      }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-zinc-300 font-light leading-relaxed border-t border-white/5 font-sans">
                    {faq.answer}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/20 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase text-white">
            All Set for <span className="gold-gradient-text">Tonight?</span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed font-light">
            Lock in a VIP booth or check this week&apos;s DJ lineup and menu before heading over.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/reset-booking"
              className="w-full sm:w-auto btn-gold-shimmer py-3.5 px-8 rounded-full text-xs font-bold uppercase tracking-[0.2em]"
            >
              Book Tickets or VIP
            </Link>
            <Link
              href="/events"
              className="w-full sm:w-auto py-3.5 px-8 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-white hover:text-[#D4AF37] border border-white/15 hover:border-[#D4AF37] transition-all"
            >
              View Calendar
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
