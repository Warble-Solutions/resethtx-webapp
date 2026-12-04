import type { Metadata } from 'next'
import GalleryContent from './gallery-content'
import JsonLd from '@/app/components/JsonLd'
import { getGalleryImages } from '@/app/actions/gallery'
import { getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Photo Gallery: Rooftop Patio, Lounge & Nightlife',
  description:
    'Photos from inside Reset HTX in Midtown Houston, including our open-air Skyline Terrace, marble cocktail bar, VIP booths, and weekend DJ nights.',
  path: '/gallery',
})

export const revalidate = 60

export default async function GalleryPage() {
  const images = await getGalleryImages()

  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#D4AF37] selection:text-black pt-32 pb-20">
      <JsonLd schema={getBreadcrumbSchema([{ name: 'Gallery', path: '/gallery' }])} />

      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h1 className="font-heading text-5xl md:text-7xl font-bold uppercase mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          The <span className="text-transparent bg-clip-text bg-linear-to-r from-[#C59D24] to-[#F0DEAA]">Gallery</span>
        </h1>
        <div className="h-1 w-24 bg-[#C59D24] mx-auto rounded-full"></div>
      </div>

      {/* CLIENT GALLERY COMPONENT */}
      <GalleryContent initialImages={images} />
    </main>
  )
}
