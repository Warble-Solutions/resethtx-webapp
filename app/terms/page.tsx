import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/app/components/JsonLd'
import { getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description:
    'Read the guest terms for Reset HTX in Midtown Houston, including ticket and VIP table policies, 21+ physical ID entry rules, SMS terms, and house dress code.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <JsonLd schema={getBreadcrumbSchema([{ name: 'Terms & Conditions', path: '/terms' }])} />
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#D4AF37] mb-4 font-heading uppercase">
            Terms &amp; Conditions
          </h1>
          <p className="text-zinc-500 text-sm">Last Updated: December 2026</p>
        </div>

        <div className="bg-zinc-900/30 border border-zinc-800 p-8 md:p-12 rounded-2xl shadow-2xl space-y-8 text-zinc-300 leading-relaxed font-sans">
          <section>
            <h2 className="text-xl font-bold text-white mb-3">
              1. Tickets, VIP Tables &amp; Refund Policy
            </h2>
            <p>
              All event ticket purchases and online VIP table reservations are final sale. We do not issue refunds, credits, or date changes unless an event is canceled by Reset HTX. If an event is moved to a new date, your existing ticket or table booking carries over automatically. On ticketed event nights, online VIP bookings cover your section reservation fee, while VIP section minimums ($275 Wednesday through Saturday, $200 Sunday) and an automatic 20% gratuity are settled at the venue.
            </p>
          </section>

          <div className="h-px bg-zinc-800" />

          <section>
            <h2 className="text-xl font-bold text-white mb-3">
              2. 21+ Physical ID Requirement
            </h2>
            <p>
              Reset HTX is strictly 21 and up on all operating nights. Every guest must show a valid, unexpired physical government-issued photo ID at the door (Driver&apos;s License, State ID, Passport, or US Military ID). Under Texas TABC rules, phone photos, screenshots, and paper copies cannot be accepted.
            </p>
          </section>

          <div className="h-px bg-zinc-800" />

          <section>
            <h2 className="text-xl font-bold text-white mb-3">
              3. Dress Code &amp; Guest Conduct
            </h2>
            <p>
              We maintain an Upscale Chic dress code, with full-length pants or clean dark denim required for men after 9:00 PM and no athletic wear, gym shorts, jerseys, flip-flops, or slides. Door hosts and management have final say on entry, and guests who are intoxicated, disorderly, or out of dress code may be declined entry or asked to leave without a refund.
            </p>
          </section>

          <div className="h-px bg-zinc-800" />

          <section>
            <h2 className="text-xl font-bold text-white mb-3">
              4. Personal Items &amp; Venue Safety
            </h2>
            <p>
              Please keep an eye on your belongings while visiting; Reset HTX is not responsible for lost, unattended, or damaged personal items in the lounge or parking areas. For lost and found inquiries, reach out to{' '}
              <a href="mailto:resethtx@gmail.com" className="text-[#D4AF37] hover:underline">
                resethtx@gmail.com
              </a>{' '}
              or call (832) 281-9991.
            </p>
          </section>

          <div className="h-px bg-zinc-800" />

          <section id="sms-terms">
            <h2 className="text-xl font-bold text-white mb-3">5. SMS Terms</h2>
            <p>
              Reset HTX (RESET BAR LLC) sends text messages to guests who text us first or tick the text opt-in box on our website. Texts are optional and not required to book or use our services. Messages include replies to your questions, booking confirmations, payment links, and event reminders. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe and HELP for help. Carriers are not liable for delayed or undelivered messages. See our Privacy Policy at{' '}
              <Link href="/privacy" className="text-[#D4AF37] hover:underline">
                resethtx.com/privacy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
