'use client';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export const faqs = [
  {
    question: 'WHAT IS THE AGE AND ID REQUIREMENT?',
    answer:
      "Reset HTX is strictly 21 and up. Every guest needs a valid, unexpired physical government photo ID at the door (Driver's License, State ID, Passport, or US Military ID). Under Texas TABC rules, phone photos, screenshots, and paper copies cannot be accepted.",
  },
  {
    question: 'IS THERE A COVER CHARGE?',
    answer:
      'Wednesday & Thursday: Free\nFriday: $20 after 10:00 PM\nSaturday: Varies depending on the DJ or special event. Check our Events calendar to see what is on tonight.\nSunday: Free unless a special ticketed event is listed.',
  },
  {
    question: 'HOW DO VIP TABLE MINIMUMS WORK?',
    answer:
      'Wednesday through Saturday, VIP bottle sections start at a $275 minimum (1 bottle). On Sundays, select bottles start at $200. A 20% automatic gratuity is added to all checks.\n\nOn ticketed event nights, locking in your section online also includes a table reservation fee.',
  },
  {
    question: 'WHERE DO I PARK?',
    answer:
      'Door-side valet parking is right outside our entrance at 606 Dennis St for $15, or $10 during Wednesday Happy Hour from 4:00 PM to 8:00 PM. Limited Midtown street parking and Uber/Lyft drop-off are also right out front.',
  },
  {
    question: 'HOW LONG DO WE KEEP OUR TABLE?',
    answer:
      'Standard reservations carry a two-hour window only on packed nights when the lounge hits full capacity and has a waitlist. Most nights you are welcome to keep your section longer, just check in with your server or floor manager.',
  },
  {
    question: 'DO YOU SHOW GAMES AND FIGHTS?',
    answer: 'Yes, we play major sporting events, playoff games, and big fight cards on our TVs.',
  },
  {
    question: 'WHAT IS YOUR REFUND POLICY?',
    answer:
      'All event tickets and VIP table reservations are final sale. We do not issue refunds, credits, or date swaps unless an event is canceled by the venue. If an event is rescheduled, your ticket carries over automatically to the new date.',
  },
  {
    question: 'IS GRATUITY INCLUDED?',
    answer: 'Yes, a 20% gratuity is automatically added to all bar tabs and VIP bottle orders.',
  },
  {
    question: 'WHAT IS THE DRESS CODE?',
    answer:
      'Upscale Chic. Clean designer or lifestyle sneakers and smart patio outfits are welcome early on, and men need full-length pants or dark jeans after 9:00 PM. No gym wear, sweatpants, sports jerseys, flip-flops, slides, or overly baggy clothes.',
  },
];

export default function FAQSection({
  className = '',
  headingAs = 'h2',
}: {
  className?: string;
  headingAs?: 'h1' | 'h2';
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const HeadingTag = headingAs;
  const ItemHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';

  return (
    <section className={`py-20 bg-black ${className}`}>
      <div className="max-w-4xl mx-auto px-6">
        <HeadingTag className="text-3xl md:text-4xl font-bold mb-12 text-center text-white tracking-widest uppercase font-heading">
          FREQUENTLY ASKED QUESTIONS
        </HeadingTag>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="border-b border-zinc-800 faq-item">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
                className="w-full flex items-center justify-between py-6 text-left focus:outline-none group cursor-pointer"
              >
                <ItemHeadingTag className="text-lg md:text-xl font-bold text-zinc-200 group-hover:text-[#D4AF37] transition-colors uppercase tracking-wide pr-8">
                  {faq.question}
                </ItemHeadingTag>
                <div className="shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-[#D4AF37]" />
                  ) : (
                    <Plus className="w-6 h-6 text-zinc-500 group-hover:text-[#D4AF37] transition-colors" />
                  )}
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
              >
                <div className="pb-6 text-zinc-400 whitespace-pre-line leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
