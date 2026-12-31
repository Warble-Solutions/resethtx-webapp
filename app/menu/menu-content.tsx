'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface MenuItem {
  id: string | number
  name: string
  description: string | null
  price: string
  category: string
  subcategory?: string | null
  image_url: string | null
}

const formatPrice = (price: string | number) => {
  const cleaned = String(price).trim()
  if (cleaned.includes('$') || cleaned.toLowerCase() === 'mp') return cleaned
  return `$${cleaned}`
}

const MAINS_ORDER = [
  'cajun pasta',
  'soft flour tacos (3)',
  'steak or chicken quesadillas',
  'smash cheese burger',
  'steak truffle fries',
]

const ADDONS_ORDER = [
  'french fries',
  'truffle fries',
  'ranch',
  'secret sauce',
  'green salsa',
  'garlic aioli',
  'extra garlic bread',
]

const SPECIALS_ORDER = [
  'smash cheese burgers',
  'jerk lamb chops',
  'street tacos minimum (5)',
  'wings minimum (8) pc',
]

function sortByOrder(list: MenuItem[], order: string[]) {
  return [...list].sort((a, b) => {
    const ai = order.indexOf(a.name.trim().toLowerCase())
    const bi = order.indexOf(b.name.trim().toLowerCase())
    if (ai === -1 && bi === -1) return a.name.localeCompare(b.name)
    if (ai === -1) return 1
    if (bi === -1) return -1
    return ai - bi
  })
}

export default function MenuContent({ items }: { items: MenuItem[] }) {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  const barBites = items.filter((item) => item.category === 'Bar Bites')
  const mainsAndTacos = sortByOrder(
    barBites.filter(
      (item) =>
        !item.subcategory ||
        item.subcategory === 'Mains & Tacos' ||
        (item.subcategory !== 'Wings' && item.subcategory !== 'Add Ons')
    ),
    MAINS_ORDER
  )
  const wingsItems = barBites.filter((item) => item.subcategory === 'Wings')
  const addOnsItems = sortByOrder(
    barBites.filter((item) => item.subcategory === 'Add Ons'),
    ADDONS_ORDER
  )
  const earlyEveningSpecials = sortByOrder(
    items.filter((item) => item.subcategory === 'Food Specials'),
    SPECIALS_ORDER
  )

  const hasAnyFood =
    mainsAndTacos.length > 0 ||
    wingsItems.length > 0 ||
    addOnsItems.length > 0 ||
    earlyEveningSpecials.length > 0

  return (
    <div className="space-y-16">
      {!hasAnyFood ? (
        <div className="text-center py-20 text-slate-400 border border-dashed border-white/10 rounded-xl">
          Menu available in venue.
        </div>
      ) : (
        <>
          {/* 1. MAINS, PASTA & TACOS */}
          {mainsAndTacos.length > 0 && (
            <section
              aria-label="Mains, Pasta & Tacos"
              className="block animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                    Kitchen Signatures
                  </span>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold uppercase text-white mt-1">
                    Pasta, Tacos &amp; Mains
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {mainsAndTacos.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onClick={() => setSelectedItem(item)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* 2. WINGS */}
          {wingsItems.length > 0 && (
            <section aria-label="Wings" className="block">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                    House Sauces
                  </span>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold uppercase text-white mt-1">
                    Wings
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {wingsItems.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onClick={() => setSelectedItem(item)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* 3. ADD ONS & SIDES */}
          {addOnsItems.length > 0 && (
            <section aria-label="Add Ons & Sides" className="block">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                    Sides &amp; Sauces
                  </span>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold uppercase text-white mt-1">
                    Add Ons
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {addOnsItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-left p-5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80 hover:border-[#D4AF37]/60 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group flex flex-col justify-between"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-heading font-bold text-white text-base group-hover:text-[#D4AF37] transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-[#D4AF37] font-bold font-heading text-base whitespace-nowrap">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-zinc-400 text-xs leading-relaxed font-sans mt-1.5">
                        {item.description}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 4. EARLY EVENING KITCHEN SPECIALS (Wed to Fri, 4 PM to 8 PM) */}
          {earlyEveningSpecials.length > 0 && (
            <section
              aria-label="Early Evening Kitchen Specials"
              className="p-6 sm:p-8 md:p-10 rounded-3xl glass-obsidian border border-[#D4AF37]/30 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/10 pb-5 mb-8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                    Wednesday Through Friday · 4 PM to 8 PM
                  </span>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold uppercase text-white mt-1">
                    Early Evening Kitchen Specials
                  </h2>
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                  Dine-In Only
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {earlyEveningSpecials.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onClick={() => setSelectedItem(item)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* CONSUMER ADVISORY */}
          <p className="text-center text-[11px] text-zinc-500 font-sans max-w-3xl mx-auto leading-relaxed">
            * Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions.
          </p>
        </>
      )}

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
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.name}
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

            {selectedItem.image_url && (
              <div className="relative h-64 w-full bg-zinc-900 border-b border-white/10">
                <Image
                  src={selectedItem.image_url}
                  alt={`${selectedItem.name} at Reset HTX`}
                  fill
                  sizes="(max-width: 768px) 100vw, 512px"
                  className="object-cover"
                />
              </div>
            )}

            <div className={selectedItem.image_url ? 'p-8' : 'pt-14 px-8 pb-8'}>
              <div className="flex justify-between items-center gap-4 mb-4">
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-white">
                  {selectedItem.name}
                </h3>
                <span className="text-xl md:text-2xl text-[#D4AF37] font-bold font-heading whitespace-nowrap">
                  {formatPrice(selectedItem.price)}
                </span>
              </div>

              <div className="prose prose-invert prose-sm">
                <p className="text-zinc-300 leading-relaxed text-sm md:text-base font-sans">
                  {selectedItem.description ||
                    'Ask your server for kitchen details and recommendations.'}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
                <span className="text-xs uppercase text-[#D4AF37] font-bold tracking-[0.2em]">
                  {selectedItem.subcategory === 'Food Specials'
                    ? 'Wed-Fri · 4 PM to 8 PM'
                    : selectedItem.subcategory || 'Kitchen'}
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
      className="flex bg-zinc-950/70 border border-zinc-800/80 rounded-2xl overflow-hidden cursor-pointer group hover:border-[#D4AF37]/60 transition-all duration-300 hover:-translate-y-1 min-h-36 md:min-h-40 shadow-md hover:shadow-[0_8px_25px_rgba(212,175,55,0.12)]"
    >
      {item.image_url && (
        <div className="w-1/3 relative bg-zinc-900 border-r border-white/5 shrink-0 overflow-hidden">
          <Image
            src={item.image_url}
            alt={`${item.name} at Reset HTX in Midtown Houston`}
            fill
            sizes="(max-width: 768px) 33vw, 200px"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>
      )}

      <div
        className={`p-5 flex flex-col justify-center relative min-w-0 ${
          item.image_url ? 'w-2/3' : 'flex-1'
        }`}
      >
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-heading font-bold text-white text-base md:text-lg leading-tight group-hover:text-[#D4AF37] transition-colors">
            {item.name}
          </h3>
          <span className="text-[#D4AF37] font-bold text-base md:text-lg leading-tight whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
        </div>

        {item.description && (
          <p className="text-zinc-400 text-xs line-clamp-3 leading-relaxed font-sans">
            {item.description}
          </p>
        )}

        <span className="text-[10px] text-zinc-500 mt-auto uppercase tracking-wider font-bold group-hover:text-[#D4AF37] transition-colors pt-2">
          View Details &rarr;
        </span>
      </div>
    </div>
  )
}
