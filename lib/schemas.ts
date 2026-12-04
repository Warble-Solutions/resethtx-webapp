const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://resethtx.com'

function toAbsoluteUrl(url: string): string {
  const trimmed = url.trim()
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `${BASE_URL}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['BarOrPub', 'Restaurant', 'NightClub', 'EventVenue'],
        '@id': `${BASE_URL}/#venue`,
        name: 'Reset HTX',
        alternateName: ['Reset Rooftop Lounge', 'Reset Rooftop & Lounge Houston'],
        description:
          'Indoor-outdoor rooftop lounge, kitchen, cocktail bar, and private event venue at 606 Dennis St in Midtown Houston, featuring open-air Downtown skyline views, Void-tuned sound, Wednesday Happy Hour, hookah, and weekend DJs.',
        url: BASE_URL,
        foundingDate: '2022',
        logo: {
          '@type': 'ImageObject',
          '@id': `${BASE_URL}/#logo`,
          url: `${BASE_URL}/logos/logo-main.png`,
          contentUrl: `${BASE_URL}/logos/logo-main.png`,
          width: 1000,
          height: 500,
          caption: 'Reset HTX Rooftop Lounge',
        },
        image: [
          `${BASE_URL}/images/venue/reset-lounge-bar-sweep.webp`,
          `${BASE_URL}/images/venue/reset-dj-booth-led.webp`,
          `${BASE_URL}/images/venue/reset-skyline-terrace.webp`,
          `${BASE_URL}/images/reset.jpeg`,
        ],
        telephone: '+1-832-281-9991',
        email: 'resethtx@gmail.com',
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+1-832-281-9991',
            email: 'resethtx@gmail.com',
            contactType: 'reservations, private events, and guest services',
            areaServed: 'US-TX',
            availableLanguage: ['English'],
          },
        ],
        priceRange: '$$',
        currenciesAccepted: 'USD',
        paymentAccepted: 'Cash, Credit Card',
        servesCuisine: ['American', 'Small Plates', 'Shareable Bar Bites', 'Cocktails'],
        hasMenu: {
          '@id': `${BASE_URL}/menu#menu`,
        },
        acceptsReservations: true,
        maximumAttendeeCapacity: 450,
        publicAccess: true,
        smokingAllowed: true,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '606 Dennis St Ste 200',
          addressLocality: 'Houston',
          addressRegion: 'TX',
          postalCode: '77006',
          addressCountry: 'US',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 29.74644,
          longitude: -95.37799,
        },
        hasMap: 'https://www.google.com/maps?cid=7103925248710962745',
        areaServed: [
          { '@type': 'Place', name: 'Midtown Houston' },
          { '@type': 'Place', name: 'Downtown Houston' },
          { '@type': 'City', name: 'Houston' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Wednesday'],
            opens: '16:00',
            closes: '23:59',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Thursday', 'Friday', 'Saturday'],
            opens: '16:00',
            closes: '02:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Sunday'],
            opens: '15:00',
            closes: '22:00',
          },
        ],
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: 'Open-Air Rooftop Skyline Terrace', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Motorized Retractable Pergola', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Void-Tuned Sound System', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'VIP Bottle Service & Mezzanine Sections', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Hookah Service', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Door Valet Parking ($15 / $10 Wednesday Happy Hour)', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Full A/V, DJ Booth & Event Lighting', value: true },
          { '@type': 'LocationFeatureSpecification', name: '21+ Venue', value: true },
        ],
        containsPlace: [
          {
            '@type': 'Place',
            name: 'The Skyline Terrace',
            description:
              '3,200 sq ft open-air rooftop terrace with Midtown and Downtown Houston skyline views, patio bar, and a motorized retractable pergola.',
            maximumAttendeeCapacity: 250,
          },
          {
            '@type': 'Place',
            name: 'The Obsidian Sound Salon',
            description:
              '2,600 sq ft indoor lounge with fluted wood acoustic treatment, Void-tuned sound, marble cocktail bar, and velvet VIP booths.',
            maximumAttendeeCapacity: 150,
          },
          {
            '@type': 'Place',
            name: 'The VIP Mezzanine & Stage',
            description:
              '1,100 sq ft raised VIP platforms overlooking the DJ booth and main floor with dedicated bottle service.',
            maximumAttendeeCapacity: 60,
          },
        ],
        knowsAbout: [
          'Rooftop Lounge & Nightlife in Midtown Houston',
          'House Cocktails & Small-Batch Agave Spirits',
          'VIP Bottle Service & Event Table Reservations',
          'Corporate Event Buyouts & Private Rooftop Venue Rentals',
          'Void Club Sound & Live Houston DJ Lineups',
          'Wednesday Rooftop Happy Hour & Hookah in Houston',
        ],
        potentialAction: {
          '@type': 'ReserveAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${BASE_URL}/reset-booking`,
            actionPlatform: [
              'http://schema.org/DesktopWebPlatform',
              'http://schema.org/MobileWebPlatform',
            ],
          },
          result: {
            '@type': 'Reservation',
            name: 'Book Event Tickets or VIP Table at Reset HTX',
          },
        },
        sameAs: [
          'https://www.instagram.com/resethtx',
          'https://www.tiktok.com/@resethtx',
          'https://www.facebook.com/share/1DQANkx6X9/',
          'https://ra.co/clubs/resethtx',
          'https://www.google.com/maps?cid=7103925248710962745',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: BASE_URL,
        name: 'Reset HTX',
        alternateName: 'Reset Rooftop Lounge Midtown Houston',
        publisher: {
          '@id': `${BASE_URL}/#venue`,
        },
        inLanguage: 'en-US',
      },
    ],
  }
}

export const HOMEPAGE_FAQS = [
  {
    question: "What are Reset HTX's hours?",
    answer:
      'We are open Wednesday through Sunday at 606 Dennis St in Midtown Houston: Wednesday 4:00 PM to 12:00 AM (Happy Hour runs 4:00 PM to 8:00 PM), Thursday through Saturday 4:00 PM to 2:00 AM, and Sunday 3:00 PM to 10:00 PM. We are closed Monday and Tuesday.',
  },
  {
    question: 'What is the dress code and age requirement?',
    answer:
      'Reset HTX is strictly 21+ with a physical government-issued ID required at the door. Our dress code is Upscale Chic: clean lifestyle sneakers and smart casual patio outfits are welcome early in the evening, and gentlemen need full-length pants or dark denim after 9:00 PM. Athletic gear, gym shoes, flip-flops, and overly baggy clothes are not allowed.',
  },
  {
    question: 'How do VIP tables and bottle minimums work?',
    answer:
      'VIP table minimums start at $275 (1 bottle) Wednesday through Saturday and $200 on Sundays, plus 20% gratuity. On ticketed event nights, locking in your section online also includes a table reservation fee. All ticket and table bookings are final sale.',
  },
  {
    question: 'Where do I park, and can I book a private event?',
    answer:
      'Valet parking is right outside our front door at 606 Dennis St for $15, or $10 during Wednesday Happy Hour from 4:00 PM to 8:00 PM. We also host birthdays, company mixers, and full rooftop buyouts for 10 to 450 guests across 6,900 sq ft.',
  },
]

export const DRESS_CODE_FAQS = [
  {
    question: 'Are sneakers allowed at Reset HTX?',
    answer:
      'Yes, clean designer and lifestyle sneakers in good condition are welcome. Beat-up gym shoes, running shoes, and cleats are not allowed.',
  },
  {
    question: 'Can men wear hats or caps?',
    answer:
      'Clean fitted caps worn forward and dress hats like fedoras are fine early on. Backwards sports caps, beanies, skull caps, and durags are not allowed during nightlife hours.',
  },
  {
    question: 'Are shorts allowed during Happy Hour or daytime sets?',
    answer:
      'Yes. Neat tailored shorts with a collared shirt are welcome during Wednesday Happy Hour (4:00 PM to 8:00 PM) and Sunday afternoons. After 9:00 PM, men need full-length pants or dark jeans.',
  },
  {
    question: 'What happens if someone in my group is out of dress code?',
    answer:
      'Entry is checked person by person at the door. Even if your group has tickets or a VIP table booked, everyone still has to meet the dress code and 21+ physical ID check, so please give your group a heads-up before heading out.',
  },
  {
    question: 'Who makes the final call at the door?',
    answer:
      'Our door hosts and managers make the final call on entry and attire so we can keep a great vibe for everyone inside.',
  },
]

export function getFaqSchema(
  faqs: Array<{ question: string; answer: string }> = HOMEPAGE_FAQS,
  pagePath = '/faq'
) {
  const list = Array.isArray(faqs) ? faqs : HOMEPAGE_FAQS
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${BASE_URL}${pagePath}#faqpage`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.faq-item'],
    },
    mainEntity: list.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function getMenuSchema(
  items: Array<{
    name: string
    description?: string | null
    price?: string | number | null
    category?: string | null
    subcategory?: string | null
    image_url?: string | null
  }>
) {
  const sectionOrder = ['Bar Bites', 'Signatures', 'Happy Hour', 'Spirits & Bottles', 'Hookah']
  const grouped = new Map<string, typeof items>()

  for (const item of items) {
    const cat = item.category || 'Bar Bites'
    if (!grouped.has(cat)) grouped.set(cat, [])
    grouped.get(cat)!.push(item)
  }

  const orderedCategories = [
    ...sectionOrder.filter((c) => grouped.has(c)),
    ...Array.from(grouped.keys()).filter((c) => !sectionOrder.includes(c)),
  ]

  const parseNumericPrice = (raw: string | number | null | undefined): string | null => {
    if (raw === null || raw === undefined) return null
    const cleaned = String(raw).trim()
    if (!cleaned || cleaned.toLowerCase() === 'mp') return null
    const match = cleaned.match(/\d+(?:\.\d+)?/)
    const num = match ? Number(match[0]) : NaN
    return Number.isFinite(num) && num > 0 ? num.toFixed(2) : null
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': `${BASE_URL}/menu#menu`,
    name: 'Reset HTX Rooftop Lounge & Kitchen Menu',
    description:
      'Shareable bar bites, house cocktails, Wednesday Happy Hour specials, bottle service packages, and hookah at Reset HTX in Midtown Houston.',
    url: `${BASE_URL}/menu`,
    inLanguage: 'en-US',
    mainEntityOfPage: `${BASE_URL}/menu`,
    hasMenuSection: orderedCategories.map((category) => ({
      '@type': 'MenuSection',
      name: category === 'Bar Bites' ? 'Kitchen & Bar Bites' : category,
      hasMenuItem: (grouped.get(category) || []).map((item) => {
        const numericPrice = parseNumericPrice(item.price)
        return {
          '@type': 'MenuItem',
          name: item.name,
          ...(item.description ? { description: item.description } : {}),
          ...(item.image_url ? { image: toAbsoluteUrl(item.image_url) } : {}),
          ...(numericPrice
            ? {
                offers: {
                  '@type': 'Offer',
                  price: numericPrice,
                  priceCurrency: 'USD',
                  availability: 'https://schema.org/InStock',
                },
              }
            : {}),
        }
      }),
    })),
  }
}

function buildHoustonIsoDateTime(dateStr: string, timeStr?: string | null): string {
  const calendarDate = dateStr.slice(0, 10)
  const hhmm = timeStr && /^\d{2}:\d{2}/.test(timeStr) ? timeStr.slice(0, 5) : '20:00'
  const probe = new Date(`${calendarDate}T12:00:00Z`)
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    timeZoneName: 'longOffset',
  }).formatToParts(probe)
  const tzOffset = parts.find((p) => p.type === 'timeZoneName')?.value.replace('GMT', '') || '-06:00'
  return `${calendarDate}T${hhmm}:00${tzOffset}`
}

export function getEventSchema(event: {
  id?: string
  title: string
  date: string
  time?: string | null
  end_time?: string | null
  description?: string | null
  image_url?: string | null
  ticket_price?: number | null
  price?: number | null
  is_sold_out?: boolean | null
  is_external_event?: boolean | null
  external_url?: string | null
  category?: string | null
}) {
  const startDate = buildHoustonIsoDateTime(event.date, event.time)
  let endDate: string | undefined
  if (event.end_time && /^\d{2}:\d{2}/.test(event.end_time)) {
    const startHour = event.time ? parseInt(event.time.slice(0, 2), 10) : 20
    const endHour = parseInt(event.end_time.slice(0, 2), 10)
    const [y, m, d] = event.date.slice(0, 10).split('-').map(Number)
    const endDay =
      endHour <= startHour
        ? new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10)
        : event.date.slice(0, 10)
    endDate = buildHoustonIsoDateTime(endDay, event.end_time)
  }

  const eventPageUrl = event.id ? `${BASE_URL}/events/${event.id}` : `${BASE_URL}/events`
  const bookingUrl =
    event.is_external_event && event.external_url ? event.external_url : eventPageUrl
  const effectivePrice = Number(event.ticket_price ?? event.price ?? 0)
  const cleanDescription = event.description
    ? event.description.replace(/[\u2014\u2013]/g, ', ').replace(/\s+/g, ' ').trim()
    : ''

  return {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    ...(event.id ? { '@id': `${BASE_URL}/events/${event.id}#event` } : {}),
    name: event.title,
    url: eventPageUrl,
    startDate,
    ...(endDate ? { endDate } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      '@id': `${BASE_URL}/#venue`,
      name: 'Reset HTX',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '606 Dennis St Ste 200',
        addressLocality: 'Houston',
        addressRegion: 'TX',
        postalCode: '77006',
        addressCountry: 'US',
      },
    },
    image: event.image_url
      ? [toAbsoluteUrl(event.image_url)]
      : [`${BASE_URL}/images/venue/reset-lounge-bar-sweep.webp`],
    description:
      cleanDescription ||
      `Live DJs, cocktails, and rooftop views for ${event.title} (${event.category || 'Nightlife'}) at Reset HTX in Midtown Houston.`,
    offers: {
      '@type': 'Offer',
      price: effectivePrice.toFixed(2),
      priceCurrency: 'USD',
      url: bookingUrl,
      availability: event.is_sold_out
        ? 'https://schema.org/SoldOut'
        : 'https://schema.org/InStock',
    },
    performer: {
      '@type': 'PerformingGroup',
      name: 'Reset HTX Resident DJs & Guest Lineup',
    },
    organizer: {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#venue`,
      name: 'Reset HTX',
      url: BASE_URL,
    },
  }
}

export function getEventsItemListSchema(events: Parameters<typeof getEventSchema>[0][]) {
  const todayHouston = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })
  const upcoming = events.filter((e) => e.date.slice(0, 10) >= todayHouston)

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${BASE_URL}/events#itemlist`,
    name: 'Upcoming Events at Reset HTX in Midtown Houston',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: upcoming.length,
    itemListElement: upcoming.map((ev, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: getEventSchema(ev),
    })),
  }
}

export function getPrivateEventsServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}/private-events#service`,
    name: 'Private Event Rentals & Full Rooftop Buyouts at Reset HTX',
    serviceType: 'Event Venue Rental & Private Catering',
    provider: {
      '@id': `${BASE_URL}/#venue`,
    },
    areaServed: {
      '@type': 'City',
      name: 'Houston',
    },
    description:
      'Private sections, company mixers, birthday celebrations, and full rooftop buyouts for 10 to 450 guests across 6,900 sq ft at Reset HTX (606 Dennis St Ste 200, Midtown Houston), with Downtown skyline views, catering, full bar, Void sound, DJ booth, and door valet.',
    audience: {
      '@type': 'Audience',
      audienceType: 'Corporate Event Planners, Private Celebrations, Adults 21+',
    },
    offers: {
      '@type': 'Offer',
      url: `${BASE_URL}/private-events`,
      availability: 'https://schema.org/InStock',
    },
  }
}

export function getBreadcrumbSchema(crumbs: Array<{ name: string; path: string }>) {
  const allCrumbs = [{ name: 'Home', path: '/' }, ...crumbs]

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: allCrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${BASE_URL}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  }
}
