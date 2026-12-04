import type { Metadata } from 'next'
import AboutClient from './AboutClient'
import JsonLd from '@/app/components/JsonLd'
import { getApprovedTestimonials } from '@/app/actions/testimonials'
import { getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'About the Venue, Rooftop Spaces & Sound',
  description:
    'Get to know Reset HTX at 606 Dennis St in Midtown Houston, home to our 3,200 sq ft Skyline Terrace, Void-tuned Obsidian Sound Salon, VIP Mezzanine, and house cocktail bar.',
  path: '/about',
})

export const revalidate = 3600

export default async function AboutPage() {
  const testimonials = await getApprovedTestimonials()

  return (
    <main>
      <JsonLd schema={getBreadcrumbSchema([{ name: 'About Us', path: '/about' }])} />
      <AboutClient testimonials={testimonials || []} />
    </main>
  )
}
