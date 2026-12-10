'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import InquireModal from '@/app/components/InquireModal'

export default function PrivateEventsClient() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }

  return (
    <main className="bg-black min-h-screen text-white">
      {/* 1. HERO SECTION */}
      <div className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/private_page/5.jpeg"
            alt="Reset HTX Rooftop Lounge and Downtown Houston Skyline View"
            fill
            sizes="100vw"
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="text-[#D4AF37] text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-4"
          >
            10 to 450 Guests • 6,900 Sq Ft • Midtown Houston
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-6 font-heading"
          >
            Private Rooftop <span className="text-[#D4AF37]">Events</span>
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed font-sans"
          >
            Rent a private lounge section or book out the entire rooftop at 606 Dennis St for birthdays, company mixers, holiday parties, and group celebrations.
          </motion.p>
          <motion.button
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.4, duration: 0.6 }}
            onClick={() => setIsModalOpen(true)}
            className="px-10 py-4 bg-[#D4AF37] text-black font-bold uppercase tracking-widest hover:bg-[#b5952f] transition-all transform hover:scale-105 rounded-full cursor-pointer"
          >
            Inquire Now
          </motion.button>
        </div>
      </div>

      {/* 2. THE VENUE & CAPACITY SPECS */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-[#D4AF37] text-sm font-bold uppercase tracking-widest mb-4">
            606 Dennis St Ste 200
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Built for Groups of 10 to 450
          </h2>
          <div className="space-y-5 text-zinc-400 leading-relaxed font-sans">
            <p>
              Less than ten minutes from Downtown Houston, Reset HTX gives your group 6,900 sq ft across three connected areas: our open-air Skyline Terrace (up to 250 guests), indoor Obsidian Sound Salon (up to 150 guests), and raised VIP Mezzanine (up to 60 guests).
            </p>
            <p>
              Reserve a dedicated lounge section for a birthday, graduation, or engagement party, or rent out the full venue for a company mixer or reception. Our team handles catering coordination, custom packages, DJ sound, lighting, and door valet so you can enjoy your own night.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-[#D4AF37] font-heading text-xl font-bold">10-450</div>
              <div className="text-zinc-500 text-xs uppercase tracking-wider mt-0.5">Guests</div>
            </div>
            <div>
              <div className="text-[#D4AF37] font-heading text-xl font-bold">6,900</div>
              <div className="text-zinc-500 text-xs uppercase tracking-wider mt-0.5">Total Sq Ft</div>
            </div>
            <div>
              <div className="text-[#D4AF37] font-heading text-xl font-bold">3 Rooms</div>
              <div className="text-zinc-500 text-xs uppercase tracking-wider mt-0.5">Indoor + Patio</div>
            </div>
            <div>
              <div className="text-[#D4AF37] font-heading text-xl font-bold">Valet</div>
              <div className="text-zinc-500 text-xs uppercase tracking-wider mt-0.5">At Front Door</div>
            </div>
          </div>
        </div>

        <div className="relative h-[280px] md:h-[500px] w-full rounded-lg overflow-hidden border border-zinc-800">
          <video
            src="/vids/vid.mp4"
            poster="/private_page/5.jpeg"
            preload="metadata"
            autoPlay
            muted
            loop
            playsInline
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
          />
        </div>
      </section>

      {/* 3. AMENITIES GRID */}
      <section className="bg-zinc-900/50 py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="sr-only">Private Event Amenities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              {
                title: 'Skyline Terrace',
                desc: 'Open-air Downtown views with a motorized retractable roof',
              },
              {
                title: 'Sound & A/V',
                desc: 'Void sound system, DJ booth, microphones, and TVs',
              },
              {
                title: 'Catering & Packages',
                desc: 'Catering and custom packages tailored to your group',
              },
              {
                title: 'Door Valet',
                desc: 'Dedicated valet drop-off right outside 606 Dennis St',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 border border-white/5 bg-black/40 rounded-lg hover:border-[#D4AF37]/50 transition-colors group"
              >
                <h3 className="text-[#D4AF37] font-bold text-xl mb-2 uppercase font-heading group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm font-sans">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VISUAL GALLERY */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[600px]">
            <div className="relative h-72 md:h-full col-span-1 rounded-lg overflow-hidden group border border-white/5">
              <Image
                src="/images/venue/reset-lounge-bar-sweep.webp"
                alt="Full indoor lounge space available for private buyouts at Reset HTX"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors" />
            </div>

            <div className="flex flex-col gap-4 h-auto md:h-full col-span-1">
              <div className="relative h-60 md:h-auto md:flex-1 rounded-lg overflow-hidden group border border-white/5">
                <Image
                  src="/images/venue/reset-skyline-terrace.webp"
                  alt="Open-air Skyline Terrace for private events at Reset HTX Midtown Houston"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="relative h-60 md:h-auto md:flex-1 rounded-lg overflow-hidden group border border-white/5">
                <Image
                  src="/images/venue/reset-vip-velvet-lounge.webp"
                  alt="VIP velvet lounge seating for private celebrations at Reset HTX"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="relative h-72 md:h-full col-span-1 rounded-lg overflow-hidden group border border-white/5">
              <Image
                src="/images/venue/reset-indoor-outdoor-patio.webp"
                alt="Open-air patio connecting directly into the indoor lounge at Reset HTX"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 bg-[#0a0a0a] border-t border-white/5 text-center px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold uppercase mb-6 tracking-tighter font-heading text-white">
            Plan Your <span className="text-[#D4AF37]">Night</span>
          </h2>
          <p className="text-xl text-zinc-400 font-medium mb-10 max-w-2xl mx-auto font-sans leading-relaxed">
            Tell us your date, estimated headcount, and what you are celebrating. Our events manager replies within 24 to 48 hours.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#D4AF37] text-black px-12 py-5 font-bold uppercase tracking-[0.2em] hover:bg-white transition-all transform hover:scale-105 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.3)] cursor-pointer"
          >
            Start Planning
          </button>
          <p className="mt-8 text-xs font-bold text-zinc-500 uppercase tracking-widest">
            * 21+ Venue • Physical Government ID Required
          </p>
        </div>
      </section>

      <InquireModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
