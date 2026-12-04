import { NextResponse } from 'next/server'
import { createPublicClient } from '@/utils/supabase/public'

export const revalidate = 3600

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://resethtx.com'
const EXCLUDED_EVENT_STATUSES = new Set(['draft', 'cancelled', 'archived'])

interface MenuRow {
  name: string
  description: string | null
  price: string | number | null
  category: string | null
  subcategory: string | null
}

interface EventRow {
  id: string
  title: string
  date: string
  time: string | null
  end_time: string | null
  description: string | null
  category: string | null
  ticket_price: number | null
  price: number | null
  is_sold_out: boolean | null
  is_external_event: boolean | null
  external_url: string | null
  status: string | null
}

function sanitizeText(raw: string | null | undefined): string {
  if (!raw) return ''
  return raw.replace(/[\u2014\u2013]/g, ', ').replace(/\s+/g, ' ').trim()
}

export async function GET() {
  const todayHouston = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })

  let menuItems: MenuRow[] = []
  let events: EventRow[] = []
  let dbFailed = false

  try {
    const supabase = createPublicClient()
    const [menuRes, eventsRes] = await Promise.all([
      supabase
        .from('menu_items')
        .select('name, description, price, category, subcategory')
        .eq('is_available', true)
        .order('name', { ascending: true }),
      supabase
        .from('events')
        .select(
          'id, title, date, time, end_time, description, category, ticket_price, price, is_sold_out, is_external_event, external_url, status'
        )
        .gte('date', todayHouston)
        .order('date', { ascending: true })
        .limit(30),
    ])

    if (menuRes.error || eventsRes.error) {
      dbFailed = true
    }

    menuItems = (menuRes.data as MenuRow[] | null) || []
    events = ((eventsRes.data as EventRow[] | null) || []).filter(
      (ev) => !ev.status || !EXCLUDED_EVENT_STATUSES.has(String(ev.status).toLowerCase())
    )
  } catch (err) {
    console.error('llms-full.txt Supabase fetch error:', err)
    dbFailed = true
  }

  const preferredCategories = [
    'Bar Bites',
    'Signatures',
    'Happy Hour',
    'Spirits & Bottles',
    'Hookah',
  ]
  const discoveredCategories = Array.from(
    new Set(menuItems.map((i) => i.category || 'Bar Bites'))
  )
  const orderedCategories = [
    ...preferredCategories.filter((c) => discoveredCategories.includes(c)),
    ...discoveredCategories.filter((c) => !preferredCategories.includes(c)),
  ]

  const menuSectionsMd = orderedCategories
    .map((cat) => {
      const catItems = menuItems.filter((i) => (i.category || 'Bar Bites') === cat)
      if (catItems.length === 0) return ''
      const heading = cat === 'Bar Bites' ? 'Kitchen & Bar Bites' : cat
      const lines = catItems.map((item) => {
        const rawPrice = item.price !== null && item.price !== undefined ? String(item.price).trim() : ''
        const formattedPrice = !rawPrice
          ? ''
          : rawPrice.includes('$') || rawPrice.toLowerCase() === 'mp'
          ? ` (${rawPrice})`
          : ` ($${rawPrice})`
        const sub = item.subcategory ? ` [${sanitizeText(item.subcategory)}]` : ''
        const desc = item.description ? `: ${sanitizeText(item.description)}` : ''
        return `- **${sanitizeText(item.name)}**${sub}${formattedPrice}${desc}`
      })
      return `### ${heading}\n\n${lines.join('\n')}`
    })
    .filter(Boolean)
    .join('\n\n')

  const eventsMd =
    events.length > 0
      ? events
          .map((ev) => {
            const effectivePrice = Number(ev.ticket_price ?? ev.price ?? 0)
            const priceLabel = ev.is_sold_out
              ? 'Sold Out'
              : effectivePrice > 0
              ? `$${effectivePrice.toFixed(2)}`
              : ev.is_external_event
              ? 'External Tickets'
              : 'Free RSVP / VIP Tables'
            const cleanDate = String(ev.date || '').slice(0, 10)
            const timeLabel = ev.time
              ? ` (${ev.time.slice(0, 5)}${ev.end_time ? ` to ${ev.end_time.slice(0, 5)}` : ''})`
              : ''
            const desc = ev.description ? `: ${sanitizeText(ev.description)}` : ''
            const targetUrl =
              ev.is_external_event && ev.external_url
                ? ev.external_url.trim()
                : `${BASE_URL}/events/${ev.id}`
            return `- **${cleanDate}${timeLabel}: [${sanitizeText(ev.title)}](${targetUrl})** [${sanitizeText(ev.category) || 'Nightlife'} | ${priceLabel}]${desc}`
          })
          .join('\n')
      : `- Check ${BASE_URL}/events for the latest weekly announcements.`

  const markdown = `# Reset HTX: Complete Venue, Menu & Events Reference

> Reset HTX (Reset Rooftop Lounge) is an indoor-outdoor rooftop lounge, cocktail bar, kitchen, and private event venue at 606 Dennis St Ste 200 in Midtown Houston, Texas.

## 1. Venue Details, Hours & Parking

- **Official Name:** Reset HTX (Reset Rooftop Lounge)
- **Opened:** Summer 2022
- **Address:** 606 Dennis St Ste 200, Houston, TX 77006 (Midtown Houston, under 10 minutes from Downtown Houston, Toyota Center, and George R. Brown Convention Center)
- **Coordinates:** 29.74644, -95.37799
- **Google Maps:** https://www.google.com/maps?cid=7103925248710962745
- **Phone:** (832) 281-9991
- **Email:** resethtx@gmail.com
- **Website:** ${BASE_URL}
- **Social Profiles:**
  - Instagram: https://www.instagram.com/resethtx
  - TikTok: https://www.tiktok.com/@resethtx
  - Facebook: https://www.facebook.com/share/1DQANkx6X9/
  - Resident Advisor: https://ra.co/clubs/resethtx
- **Operating Hours:**
  - Monday and Tuesday: Closed
  - Wednesday: 4:00 PM to 12:00 AM (Happy Hour runs 4:00 PM to 8:00 PM)
  - Thursday: 4:00 PM to 2:00 AM
  - Friday and Saturday: 4:00 PM to 2:00 AM
  - Sunday: 3:00 PM to 10:00 PM
- **Valet & Parking:** Door-side valet right outside 606 Dennis St for $15 ($10 during Wednesday Happy Hour, 4:00 PM to 8:00 PM). Easy Uber/Lyft drop-off out front and limited Midtown street parking nearby.

## 2. Spaces & Private Event Capacities (6,900 Sq Ft Total)

- **The Skyline Terrace (3,200 sq ft | Up to 250 Guests):** Open-air rooftop patio with 360-degree Midtown and Downtown Houston skyline views, outdoor cocktail bar, hookah service, and a motorized retractable pergola.
- **The Obsidian Sound Salon (2,600 sq ft | Up to 150 Guests):** Indoor lounge built with fluted walnut acoustic paneling, Void-tuned line arrays (35Hz to 20kHz), overhead RGBW LED ceiling grid, fluted marble cocktail bar, and velvet VIP booths.
- **The VIP Mezzanine & Stage (1,100 sq ft | Up to 60 Guests):** Raised VIP platforms looking straight over the illuminated RESET DJ booth and main floor with dedicated bottle service.
- **Full Venue Private Buyout (6,900 sq ft | Up to 450 Guests):** Complete indoor lounge + open-air rooftop buyout for company mixers, holiday parties, receptions, and group celebrations (${BASE_URL}/private-events).

## 3. House Rules, Cover & VIP Bottle Minimums

- **Age & ID Policy:** Strictly 21+ on all operating nights. Every guest needs a valid, unexpired physical government photo ID (Driver's License, State ID, Passport, or US Military ID). Under Texas TABC law, phone photos, screenshots, and paper slips cannot be accepted.
- **Dress Code (${BASE_URL}/dress-code):** Upscale Chic. Clean designer or lifestyle sneakers and smart patio outfits (including tailored dress shorts with a collared shirt) are welcome during Wednesday Happy Hour and Sunday afternoons. After 9:00 PM, men need full-length pants or clean dark denim. Sweatpants, gym shorts, sports jerseys, undershirts, flip-flops, slides, and overly baggy pants are not allowed.
- **Cover Charges:** Wednesday and Thursday have no cover; Friday is $20 after 10:00 PM; Saturday cover varies depending on the DJ or special event (check ${BASE_URL}/events); Sunday has no cover unless a special ticketed event is listed.
- **VIP Bottle Minimums & Booking Policy:** Wednesday through Saturday VIP sections start at a $275 minimum (1 bottle), and Sunday select bottles start at $200, plus an automatic 20% gratuity. On ticketed event nights, locking in a section online also includes a table reservation fee. All event tickets and VIP bookings are final sale unless an event is canceled by the venue.

## 4. Upcoming Events (${BASE_URL}/events)

${eventsMd}

## 5. Food, Cocktails, Bottle Service & Hookah Menu (${BASE_URL}/menu)

${menuSectionsMd || `Full menu available online at ${BASE_URL}/menu`}
`

  return new NextResponse(markdown, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': dbFailed
        ? 'no-store'
        : 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
