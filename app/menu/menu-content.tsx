'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface MenuItem {
  id: number
  name: string
  description: string | null
  price: string
  category: string
  subcategory?: string | null
  image_url: string | null
}

const formatPrice = (price: string | number) => {
  if (String(price).includes('$') || String(price).toLowerCase() === 'mp') return price
  return `$${price}`
}

export default function MenuContent({ items }: { items: MenuItem[] }) {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const foodItems = items.filter((item) => item.category === 'Bar Bites')

  return (
    <div>
      {/* FOOD SECTION ONLY (Non-food categories temporarily hidden in UI; intact in DB) */}
      <section aria-label="Kitchen & Small Plates" className="block animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h2 className="sr-only">Kitchen &amp; Small Plates</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
          {foodItems.length > 0 ? (
            foodItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onClick={() => setSelectedItem(item)}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-slate-400 border border-dashed border-white/10 rounded-xl">
              Menu available in venue.
            </div>
          )}
        </div>
      </section>

      {/* PRIVATE DINING / RESERVATION BANNER */}
      <div className="mt-20 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-[#D4AF37]/30 text-center relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#D4AF37]/10 blur-[90px] rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
            Group Dining &amp; Celebrations
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-white mt-2 mb-4">
            Reserve Your Table Above The Skyline
          </h2>
          <p className="text-slate-400 text-sm md:text-base font-sans leading-relaxed mb-8">
            Planning a birthday, date night, or group celebration? Grab a VIP table for your crew or reach out about a private section.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/reset-booking"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              Reserve Table
            </Link>
            <Link
              href="/private-events"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-white/20 text-white font-bold uppercase tracking-widest text-xs rounded-full hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
            >
              Private Buyouts
            </Link>
          </div>
        </div>
      </div>

      {/* POPUP MODAL */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-zinc-950 border border-[#D4AF37]/50 max-w-lg w-full rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.25)] cursor-default relative"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/70 border border-white/15 text-white rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-colors cursor-pointer"
            >
              ✕
            </button>

            <div className="relative h-64 w-full bg-zinc-900 border-b border-white/10">
              {selectedItem.image_url ? (
                <Image
                  src={selectedItem.image_url}
                  alt={`${selectedItem.name} at Reset HTX`}
                  fill
                  sizes="(max-width: 768px) 100vw, 512px"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-600 font-sans text-sm">
                  No Image Available
                </div>
              )}
            </div>

            <div className="p-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-white">
                  {selectedItem.name}
                </h3>
                <span className="text-xl md:text-2xl text-[#D4AF37] font-bold font-heading">
                  {formatPrice(selectedItem.price)}
                </span>
              </div>

              <div className="prose prose-invert prose-sm">
                <p className="text-zinc-300 leading-relaxed text-sm md:text-base font-sans">
                  {selectedItem.description || 'Ask your server for kitchen details and recommendations.'}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
                <span className="text-xs uppercase text-[#D4AF37] font-bold tracking-[0.2em]">
                  Kitchen
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="text-white hover:text-[#D4AF37] text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Back to Menu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function MenuItemCard({ item, onClick }: { item: MenuItem; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="flex bg-zinc-950/70 border border-zinc-800/80 rounded-2xl overflow-hidden cursor-pointer group hover:border-[#D4AF37]/60 transition-all duration-300 hover:-translate-y-1 h-36 md:h-40 shadow-md hover:shadow-[0_8px_25px_rgba(212,175,55,0.12)]"
    >
      {item.image_url && (
        <div className="w-1/3 relative h-full bg-zinc-900 border-r border-white/5 shrink-0 overflow-hidden">
          <Image
            src={item.image_url}
            alt={`${item.name} at Reset HTX in Midtown Houston`}
            fill
            sizes="(max-width: 768px) 33vw, 200px"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>
      )}

      <div className={`p-5 flex flex-col justify-center relative min-w-0 ${item.image_url ? 'w-2/3' : 'flex-1'}`}>
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-heading font-bold text-white text-base md:text-lg leading-tight group-hover:text-[#D4AF37] transition-colors">
            {item.name}
          </h3>
          <span className="text-[#D4AF37] font-bold text-base md:text-lg leading-tight whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
        </div>

        <p className="text-zinc-400 text-xs line-clamp-2 leading-relaxed font-sans">
          {item.description}
        </p>

        <span className="text-[10px] text-zinc-500 mt-auto uppercase tracking-wider font-bold group-hover:text-[#D4AF37] transition-colors pt-2">
          View Details &rarr;
        </span>
      </div>
    </div>
  )
}
