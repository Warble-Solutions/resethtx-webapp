'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Minus } from 'lucide-react'
import { HOMEPAGE_FAQS } from '@/lib/schemas'

export default function HomeFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 bg-black border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Before You Head Over
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white uppercase tracking-tight">
              Quick <span className="text-[#D4AF37]">Answers</span>
            </h2>
          </div>
          <Link
            href="/faq"
            className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] hover:text-white transition-colors"
          >
            See All FAQs -&gt;
          </Link>
        </div>

        <div className="space-y-2">
          {HOMEPAGE_FAQS.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className="border-b border-zinc-800 faq-item">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between py-5 text-left focus:outline-none group cursor-pointer"
                >
                  <h3 className="text-base md:text-lg font-bold text-zinc-200 group-hover:text-[#D4AF37] transition-colors pr-8">
                    {faq.question}
                  </h3>
                  <span className="shrink-0">
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-[#D4AF37]" />
                    ) : (
                      <Plus className="w-5 h-5 text-zinc-500 group-hover:text-[#D4AF37] transition-colors" />
                    )}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="pb-6 text-slate-400 text-sm md:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
