import type { Metadata } from 'next'
import ContactForm from '@/app/components/ContactForm'
import JsonLd from '@/app/components/JsonLd'
import { createPublicClient } from '@/utils/supabase/public'
import { getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact, Hours & Midtown Houston Directions',
  description:
    'Find Reset HTX at 606 Dennis St Ste 200 in Midtown Houston, TX 77006. Check weekly hours, valet parking info, phone (832) 281-9991, or send us a question.',
  path: '/contact',
})

export const revalidate = 3600

const VERIFIED_MAPS_LINK = 'https://www.google.com/maps?cid=7103925248710962745'
const VERIFIED_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3464.08!2d-95.37799!3d29.74644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640bf6f6e5229c9%3A0x6296366020586e39!2s606%20Dennis%20St%20STE%20200%2C%20Houston%2C%20TX%2077006!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus'

export default async function ContactPage() {
  const supabase = createPublicClient()
  const { data: settings } = await supabase.from('site_settings').select('*').single()

  const hoursWedThu = (settings?.hours_wed_thu || '4pm - 12am 4pm - 2am')
    .replace(/\s+/g, ' ')
    .trim()
  const splitWedThu = hoursWedThu.toLowerCase() === '4pm - 12am 4pm - 2am'
  const email = (settings?.email || 'resethtx@gmail.com').trim()
  const phone = (settings?.phone || '(832) 281-9991').trim()
  const cleanPhoneDigits = phone.replace(/\D/g, '')
  const rawEmbed = (settings?.google_maps_embed_url || '').trim()
  const mapEmbedUrl =
    rawEmbed && !rawEmbed.includes('5555555555555555') ? rawEmbed : VERIFIED_EMBED_URL

  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#D4AF37] selection:text-black pt-32 pb-20">
      <JsonLd schema={getBreadcrumbSchema([{ name: 'Contact', path: '/contact' }])} />

      {/* 1. HEADER */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h1 className="font-heading text-5xl md:text-7xl font-bold uppercase mb-6">
          Get in <span className="text-[#D4AF37]">Touch</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto font-sans">
          Questions about VIP tables, private rooftop buyouts, lost and found, or tonight&apos;s lineup? Reach out below or give us a call.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* 2. LEFT: CONTACT INFO */}
        <div className="space-y-12">
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-white mb-2">Locations</h2>
              <p className="text-slate-300 font-sans">
                <span className="text-white font-semibold">Venue / operations:</span>{' '}
                <a
                  href={VERIFIED_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {settings?.address || '606 Dennis St Ste 200, Houston, TX 77006'}
                </a>
              </p>
              <p className="text-slate-500 text-sm font-sans mt-1">
                Door valet out front ($15 regular, or $10 on Wednesdays 4 to 8 PM)
              </p>
              <p className="text-slate-400 text-sm font-sans mt-3">
                <span className="text-slate-300 font-semibold">Head office:</span> 5411 Darling Street, Houston, TX 77007
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-white mb-2">Hours</h2>
              <ul className="text-slate-400 font-sans space-y-1.5">
                <li className="flex justify-between w-56">
                  <span>Mon - Tue:</span>
                  <span className="text-white font-medium">
                    {settings?.hours_mon_tue || 'Closed'}
                  </span>
                </li>
                {splitWedThu ? (
                  <>
                    <li className="flex justify-between w-56">
                      <span>Wednesday:</span>
                      <span className="text-white font-medium">4pm - 12am</span>
                    </li>
                    <li className="flex justify-between w-56">
                      <span>Thursday:</span>
                      <span className="text-white font-medium">4pm - 2am</span>
                    </li>
                  </>
                ) : (
                  <li className="flex justify-between w-56">
                    <span>Wed - Thu:</span>
                    <span className="text-white font-medium">{hoursWedThu}</span>
                  </li>
                )}
                <li className="flex justify-between w-56">
                  <span>Fri - Sat:</span>
                  <span className="text-white font-medium">
                    {settings?.hours_fri_sat || '4pm - 2am'}
                  </span>
                </li>
                <li className="flex justify-between w-56">
                  <span>Sunday:</span>
                  <span className="text-white font-medium">
                    {settings?.hours_sun || '3pm - 10pm'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-white mb-2">Direct Contact</h2>
              <p className="text-slate-400 font-sans space-y-1">
                <span className="block">
                  <a href={`mailto:${email}`} className="hover:text-[#D4AF37] transition-colors">
                    {email}
                  </a>
                </span>
                <span className="block">
                  Call:{' '}
                  <a
                    href={`tel:+1${cleanPhoneDigits.length === 10 ? cleanPhoneDigits : '8322819991'}`}
                    className="text-slate-300 hover:text-[#D4AF37] transition-colors"
                  >
                    {phone}
                  </a>
                </span>
                <span className="block pt-2 text-slate-300">
                  Text us:{' '}
                  <a
                    href="sms:+13462585757"
                    className="text-[#D4AF37] font-semibold hover:underline"
                  >
                    (346) 258-5757
                  </a>
                </span>
                <span className="block text-sm text-slate-400 leading-relaxed">
                  Text us for hours, directions, or table availability. Msg &amp; data rates may apply. Reply HELP for help, STOP to opt out.
                </span>
              </p>
            </div>
          </div>

          {/* Map Embed */}
          <div className="w-full h-64 rounded-2xl overflow-hidden border border-white/10 transition-all duration-500">
            <iframe
              src={mapEmbedUrl}
              title="Reset HTX Location at 606 Dennis St Ste 200, Houston, TX 77006"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        {/* 3. RIGHT: CONTACT FORM */}
        <ContactForm headingAs="h2" />
      </div>
    </main>
  )
}
