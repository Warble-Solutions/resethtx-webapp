'use client'

import React from 'react'
import Image from 'next/image'
import { Crown, Star, Briefcase } from 'lucide-react'
import { useInquire } from '../context/InquireContext'

export default function ExclusiveAccess() {
    const { openInquiry } = useInquire()
    const cards = [
        {
            id: 1,
            title: 'VIP SECTIONS',
            description: 'Raised VIP booths and dedicated table service for your group, starting at $275 Wed to Sat and $200 on Sundays.',
            icon: <Crown className="w-5 h-5 text-black" />,
            buttonText: 'BOOK A SECTION',
            image: '/images/venue/reset-vip-platforms.webp',
        },
        {
            id: 2,
            title: 'PRIVATE PARTIES',
            description: 'Grab a semi-private lounge area for birthdays, graduations, and group nights out without planning from scratch.',
            icon: <Star className="w-5 h-5 text-black" />,
            buttonText: 'PLAN A PARTY',
            image: '/images/venue/reset-vip-velvet-lounge.webp',
        },
        {
            id: 3,
            title: 'CORPORATE EVENTS',
            description: 'Host 10 to 450 guests minutes from Downtown Houston with skyline patio views, catering, A/V, and door valet.',
            icon: <Briefcase className="w-5 h-5 text-black" />,
            buttonText: 'INQUIRE FOR GROUPS',
            image: '/images/venue/reset-sound-salon.webp',
        }
    ]

    return (
        <section className="bg-black py-20 px-6 border-b border-white/5">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
                    <div>
                        <span className="block text-[#D4AF37] text-xs font-bold tracking-[0.3em] mb-4">
                            UPGRADE YOUR NIGHT
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white uppercase leading-tight font-heading">
                            EXCLUSIVE <span className="bg-[#D3AE3A] text-black px-2 inline-block transform -skew-x-6">ACCESS</span>
                        </h2>
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                    {cards.map((card) => {
                        return (
                            <button
                                key={card.id}
                                onClick={() => openInquiry()}
                                type="button"
                                className="group relative h-[450px] w-full overflow-hidden rounded-xl cursor-pointer border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500 block text-left"
                            >
                                {/* Background Image */}
                                <Image
                                    src={card.image}
                                    alt={`${card.title} at Reset HTX Rooftop Lounge Midtown Houston`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Overlay (Gradient) */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 w-full p-8">

                                    {/* Icon Circle */}
                                    <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-[#D4AF37]/20 group-hover:scale-110 transition-transform duration-300">
                                        {card.icon}
                                    </div>

                                    <h3 className="text-2xl font-bold text-white uppercase mb-3 font-heading tracking-wide">
                                        {card.title}
                                    </h3>

                                    <p className="text-slate-300 text-sm leading-relaxed mb-6 group-hover:text-white transition-colors">
                                        {card.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-xs tracking-widest uppercase">
                                        {card.buttonText} <span className="text-lg leading-none">&gt;</span>
                                    </div>

                                    {/* Animated Line */}
                                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#D4AF37] transition-all duration-500 group-hover:w-full" />
                                </div>
                            </button>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}
