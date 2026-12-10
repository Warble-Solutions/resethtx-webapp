import { createPublicClient } from '@/utils/supabase/public'
import Image from 'next/image'
import Link from 'next/link'
import { Instagram, Facebook, Youtube } from 'lucide-react'

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.394 6.394 0 0 0-5.394 9.365 6.394 6.394 0 0 0 10.964-2.413v-8.25a8.32 8.32 0 0 0 3.663 1.478v-3.51a4.803 4.803 0 0 1-.004-.004z" />
  </svg>
)

const VERIFIED_MAPS_LINK = 'https://www.google.com/maps?cid=7103925248710962745'

const DEFAULT_SETTINGS = {
  address: '606 Dennis St Ste 200, Houston, TX 77006',
  phone: '(832) 281-9991',
  email: 'resethtx@gmail.com',
  instagram_url: 'https://www.instagram.com/resethtx',
  facebook_url: 'https://www.facebook.com/share/1DQANkx6X9/',
  tiktok_url: 'https://www.tiktok.com/@resethtx',
  youtube_url: '',
  hours_mon_tue: 'Closed',
  hours_wed_thu: '4pm - 12am 4pm - 2am',
  hours_fri_sat: '4pm - 2am',
  hours_sun: '3pm - 10pm',
  google_maps_embed_url:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3464.08!2d-95.37799!3d29.74644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640bf6f6e5229c9%3A0x6296366020586e39!2s606%20Dennis%20St%20STE%20200%2C%20Houston%2C%20TX%2077006!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus',
}

export default async function Footer() {
  let dbSettings: Record<string, string | null> | null = null
  try {
    const supabase = createPublicClient()
    const { data } = await supabase.from('site_settings').select('*').single()
    dbSettings = data
  } catch {
    dbSettings = null
  }

  const rawEmbed = (dbSettings?.google_maps_embed_url || '').trim()
  const validEmbedUrl =
    rawEmbed && !rawEmbed.includes('5555555555555555')
      ? rawEmbed
      : DEFAULT_SETTINGS.google_maps_embed_url

  const settings = {
    ...DEFAULT_SETTINGS,
    ...(dbSettings || {}),
    address: (dbSettings?.address || DEFAULT_SETTINGS.address).trim(),
    phone: (dbSettings?.phone || DEFAULT_SETTINGS.phone).trim(),
    email: (dbSettings?.email || DEFAULT_SETTINGS.email).trim(),
    instagram_url: (dbSettings?.instagram_url || DEFAULT_SETTINGS.instagram_url).trim(),
    facebook_url: (dbSettings?.facebook_url || DEFAULT_SETTINGS.facebook_url).trim(),
    tiktok_url: (dbSettings?.tiktok_url || DEFAULT_SETTINGS.tiktok_url).trim(),
    youtube_url: (dbSettings?.youtube_url || DEFAULT_SETTINGS.youtube_url).trim(),
    hours_mon_tue: (dbSettings?.hours_mon_tue || DEFAULT_SETTINGS.hours_mon_tue).trim(),
    hours_wed_thu: (dbSettings?.hours_wed_thu || DEFAULT_SETTINGS.hours_wed_thu)
      .replace(/\s+/g, ' ')
      .trim(),
    hours_fri_sat: (dbSettings?.hours_fri_sat || DEFAULT_SETTINGS.hours_fri_sat).trim(),
    hours_sun: (dbSettings?.hours_sun || DEFAULT_SETTINGS.hours_sun).trim(),
    google_maps_embed_url: validEmbedUrl,
  }

  const splitWedThu = settings.hours_wed_thu.toLowerCase() === '4pm - 12am 4pm - 2am'
  const cleanPhoneDigits = settings.phone.replace(/\D/g, '')

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-10 px-6 relative overflow-hidden">
      {/* Watermark */}
      <div className="absolute bottom-4 right-4 pointer-events-none overflow-hidden opacity-10 select-none">
        <Image
          src="/logos/r_logo.png"
          alt="Reset HTX Emblem"
          width={200}
          height={200}
          className="w-[150px] md:w-[200px] h-auto object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 mb-16 relative z-10">
        {/* COL 1: CONTACT US */}
        <div>
          <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-8">
            Contact Us
          </h3>

          <div className="flex flex-col gap-6">
            {/* Addresses */}
            <div className="flex items-start gap-4">
              <div className="text-[#D4AF37] mt-1 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              </div>
              <div className="space-y-2 text-sm leading-relaxed max-w-[240px]">
                <p className="text-slate-400">
                  <span className="text-zinc-300 font-semibold block">Venue / operations:</span>
                  <a
                    href={VERIFIED_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {settings.address}
                  </a>
                </p>
                <p className="text-slate-500 text-xs leading-relaxed">
                  <span className="text-zinc-400 font-semibold block">Head office:</span>
                  5411 Darling Street, Houston, TX 77007
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="text-[#D4AF37] shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </div>
              <a
                href={`tel:+1${cleanPhoneDigits.length === 10 ? cleanPhoneDigits : '8322819991'}`}
                className="text-slate-400 hover:text-[#D4AF37] transition-colors"
              >
                {settings.phone}
              </a>
            </div>

            {/* Text / SMS */}
            <div className="flex items-start gap-4">
              <div className="text-[#D4AF37] mt-1 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed max-w-[240px]">
                Text us:{' '}
                <a
                  href="sms:+13462585757"
                  className="text-slate-200 hover:text-[#D4AF37] font-semibold transition-colors"
                >
                  (346) 258-5757
                </a>
                . By texting us, you agree to receive replies and booking-related messages. Msg &amp; data rates may apply. Reply STOP to opt out.
              </p>
            </div>

            {/* Email */}
            {settings.email && (
              <div className="flex items-center gap-4">
                <div className="text-[#D4AF37]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                </div>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-slate-400 hover:text-[#D4AF37] transition-colors"
                >
                  {settings.email}
                </a>
              </div>
            )}

            {/* Social Icons */}
            <div className="mt-2 flex items-center gap-2">
              {settings.instagram_url && (
                <Link
                  href={settings.instagram_url.split('?')[0].trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Reset HTX on Instagram"
                  className="group relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#D4AF37]/10 transition-all duration-300"
                >
                  <Instagram className="w-5 h-5 text-zinc-400 group-hover:text-[#D4AF37] transition-colors duration-300" />
                </Link>
              )}
              {settings.facebook_url && (
                <Link
                  href={settings.facebook_url.split('?')[0].trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Reset HTX on Facebook"
                  className="group relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#D4AF37]/10 transition-all duration-300"
                >
                  <Facebook className="w-5 h-5 text-zinc-400 group-hover:text-[#D4AF37] transition-colors duration-300" />
                </Link>
              )}
              {settings.tiktok_url && (
                <Link
                  href={settings.tiktok_url.split('?')[0].trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Reset HTX on TikTok"
                  className="group relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#D4AF37]/10 transition-all duration-300"
                >
                  <TikTokIcon className="w-5 h-5 text-zinc-400 group-hover:text-[#D4AF37] transition-colors duration-300" />
                </Link>
              )}
              {settings.youtube_url && (
                <Link
                  href={settings.youtube_url.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Subscribe to Reset HTX on YouTube"
                  className="group relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#D4AF37]/10 transition-all duration-300"
                >
                  <Youtube className="w-5 h-5 text-zinc-400 group-hover:text-[#D4AF37] transition-colors duration-300" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* COL 2: QUICK LINKS */}
        <div>
          <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-8">
            Quick Links
          </h3>
          <div className="flex flex-col gap-3.5 text-sm md:text-base">
            <Link href="/reset-booking" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              Reservations
            </Link>
            <Link href="/events" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              Events Calendar
            </Link>
            <Link href="/menu" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              Menu
            </Link>
            <Link href="/private-events" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              Private Events
            </Link>
            <Link href="/about" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              About Us
            </Link>
            <Link href="/dress-code" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              Dress Code
            </Link>
            <Link href="/gallery" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              Gallery
            </Link>
            <Link href="/faq" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              FAQ
            </Link>
            <Link href="/contact" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-slate-400 hover:text-[#D4AF37] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

        {/* COL 3: HOURS */}
        <div>
          <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-8">
            Hours
          </h3>
          <div className="flex flex-col gap-4 text-sm md:text-base">
            <div className="flex justify-between border-b border-white/10 pb-3">
              <span className="text-slate-400">Mon - Tue</span>
              <span className="text-white font-bold">{settings.hours_mon_tue}</span>
            </div>
            {splitWedThu ? (
              <>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-slate-400">Wednesday</span>
                  <span className="text-white font-bold">4pm - 12am</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-slate-400">Thursday</span>
                  <span className="text-white font-bold">4pm - 2am</span>
                </div>
              </>
            ) : (
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400">Wed - Thu</span>
                <span className="text-white font-bold">{settings.hours_wed_thu}</span>
              </div>
            )}
            <div className="flex justify-between border-b border-white/10 pb-3">
              <span className="text-slate-400">Fri - Sat</span>
              <span className="text-white font-bold">{settings.hours_fri_sat}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-3">
              <span className="text-slate-400">Sunday</span>
              <span className="text-white font-bold">{settings.hours_sun}</span>
            </div>
          </div>
        </div>

        {/* COL 4: MAP */}
        <div className="h-64 lg:h-auto rounded-xl overflow-hidden border border-white/10 relative group">
          <iframe
            src={settings.google_maps_embed_url}
            title="Reset HTX Midtown Houston Google Map"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="transition-all duration-500"
          ></iframe>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-slate-600 text-xs uppercase tracking-widest text-center md:text-left">
          &copy; {new Date().getFullYear()} Reset HTX. All rights reserved.
        </div>

        <div className="flex items-center justify-center gap-2 mt-8 md:mt-0">
          <span className="text-zinc-500 text-xs uppercase tracking-widest">Powered by</span>
          <a
            href="https://kentagiouskollective.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity group"
          >
            <Image
              src="/logos/kentagious.png"
              alt="Kentagious Kollective Logo"
              width={24}
              height={24}
              className="h-6 w-auto object-contain"
            />
            <span className="text-[#D4AF37] text-xs font-bold tracking-wider uppercase group-hover:underline">
              Kentagious Kollective
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
