import type { Metadata } from 'next'
import JsonLd from '@/app/components/JsonLd'
import { getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Read how Reset HTX (606 Dennis St Ste 200, Houston, TX 77006) handles ticket purchases, table reservations, SMS messaging, payment security, and guest privacy.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <JsonLd schema={getBreadcrumbSchema([{ name: 'Privacy Policy', path: '/privacy' }])} />
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#D4AF37] mb-4 font-heading uppercase">
            Privacy Policy
          </h1>
          <p className="text-zinc-500 text-sm">Last Updated: December 2026</p>
        </div>

        <div className="bg-zinc-900/30 border border-zinc-800 p-8 md:p-12 rounded-2xl shadow-2xl space-y-8 text-zinc-300 leading-relaxed font-sans">
          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Information We Collect</h2>
            <p>
              When you buy event tickets, RSVP, reserve a VIP table, submit an inquiry, or leave a review on resethtx.com, we collect the details needed to confirm your request: your name, email address, phone number, date of birth (to verify 21+ eligibility), and booking details.
            </p>
          </section>

          <div className="h-px bg-zinc-800" />

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. How We Use Your Information</h2>
            <p>
              We use your contact details to send booking confirmations, digital tickets, table updates, and replies to private event or general inquiries. We do not sell or rent guest contact lists to third parties.
            </p>
          </section>

          <div className="h-px bg-zinc-800" />

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. Payments &amp; Site Analytics</h2>
            <p>
              Online card payments are processed directly through Stripe over encrypted connections, and Reset HTX does not store full credit card numbers on its servers. We also use Google Analytics to understand basic website traffic and page performance.
            </p>
          </section>

          <div className="h-px bg-zinc-800" />

          <section id="sms-messaging">
            <h2 className="text-xl font-bold text-white mb-3">4. SMS / Text Messaging</h2>
            <p className="mb-4">
              When you text Reset HTX first, or tick the text opt-in box on our website, we use your number only to reply to your messages and to send booking-related texts (confirmations, payment links, and event-day reminders). Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time, or HELP for help.
            </p>
            <p className="font-semibold text-white">
              Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes. SMS opt-in data and consent will not be shared with any third parties.
            </p>
          </section>

          <div className="h-px bg-zinc-800" />

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Venue Photography &amp; Video</h2>
            <p>
              Our photo and video team captures weekend nights and special events inside Reset HTX. By entering the lounge, you understand that crowd and atmosphere footage may appear on our website or official social media pages.
            </p>
          </section>

          <div className="h-px bg-zinc-800" />

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. Contact &amp; Business Addresses</h2>
            <p className="mb-4">
              If you have a question about your booking data or want an inquiry removed, email us at{' '}
              <a href="mailto:resethtx@gmail.com" className="text-[#D4AF37] hover:underline">
                resethtx@gmail.com
              </a>
              , call{' '}
              <a href="tel:+18322819991" className="text-[#D4AF37] hover:underline">
                (832) 281-9991
              </a>
              , or text{' '}
              <a href="sms:+13462585757" className="text-[#D4AF37] hover:underline">
                (346) 258-5757
              </a>
              .
            </p>
            <div className="space-y-1.5 text-sm text-zinc-300">
              <p>
                <strong className="text-white">Business Entity:</strong> Reset HTX (RESET BAR LLC)
              </p>
              <p>
                <strong className="text-white">Head office:</strong> 5411 Darling Street, Houston, TX 77007
              </p>
              <p>
                <strong className="text-white">Venue / operations:</strong> 606 Dennis St Ste 200, Houston, TX 77006
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
