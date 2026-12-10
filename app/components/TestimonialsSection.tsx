export interface TestimonialItem {
  id: string | number
  quote: string
  author_name: string | null
  author_role?: string | null
  created_at?: string
  is_active?: boolean
  rating?: number
}

const HIDDEN_REVIEW_PATTERN =
  /\b(drinks?|cocktails?|liquors?|spirits?|bottles?|alcohol|tequila|hookah|happy\s+hour|bartenders?|shots?)\b/i

export default function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialItem[]
}) {
  const visibleTestimonials = (testimonials || []).filter(
    (t) => !HIDDEN_REVIEW_PATTERN.test(t.quote || '')
  )
  if (visibleTestimonials.length === 0) return null

  return (
    <section className="py-24 bg-[#0F172A] border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] tracking-[0.3em] font-bold text-sm mb-4 uppercase">
            From Our Guests
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white uppercase">
            Word Around{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#D4AF37] to-[#F0DEAA]">
              Midtown
            </span>
          </h2>
        </div>

        <div className="flex overflow-x-auto gap-8 pb-8 snap-x snap-mandatory custom-scrollbar">
          {visibleTestimonials.map((t) => {
            const displayName = (t.author_name || 'Guest').trim() || 'Guest'
            const initial = displayName.charAt(0).toUpperCase()

            return (
              <div
                key={t.id}
                className="shrink-0 w-[85vw] md:w-96 snap-center bg-black/40 border border-white/5 p-8 relative group hover:border-[#D4AF37]/30 transition-all duration-500 flex flex-col"
              >
                <div className="absolute top-6 right-6 text-6xl text-[#D4AF37]/40 font-serif leading-none group-hover:text-[#D4AF37] transition-colors">
                  &ldquo;
                </div>

                <div className="flex text-[#D4AF37] text-sm mb-4">
                  {Array.from({ length: t.rating || 5 }).map((_, i) => (
                    <span key={i}>&#9733;</span>
                  ))}
                </div>

                <p className="text-slate-300 italic mb-8 relative z-10 font-sans leading-relaxed min-h-[80px]">
                  {t.quote}
                </p>

                <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-[#D4AF37] to-[#8a701f] flex items-center justify-center text-black font-bold font-heading shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                    {initial}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm uppercase tracking-wider">
                      {displayName}
                    </h3>
                    <p className="text-[#D4AF37] text-xs font-bold opacity-70">
                      {t.author_role || 'Guest'}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}

          <div className="w-4 shrink-0" />
        </div>
      </div>
    </section>
  )
}
