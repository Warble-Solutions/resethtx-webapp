'use client'

import { useState } from 'react'
import Image from 'next/image'

interface GalleryImage {
  id: string
  image_url: string
  created_at?: string
  alt?: string
  category?: string
}

const defaultImages: GalleryImage[] = [
  {
    id: '1',
    image_url: '/images/venue/reset-lounge-bar-sweep.webp',
    alt: 'Indoor Lounge Space at Reset HTX',
    category: 'Interior',
  },
  {
    id: '2',
    image_url: '/images/venue/reset-dj-booth-led.webp',
    alt: 'Illuminated RESET DJ Booth & LED Ceiling',
    category: 'Sound',
  },
  {
    id: '3',
    image_url: '/images/venue/reset-skyline-terrace.webp',
    alt: 'Open-Air Skyline Terrace',
    category: 'Rooftop',
  },
  {
    id: '4',
    image_url: '/images/venue/reset-sound-salon.webp',
    alt: 'The Obsidian Sound Salon',
    category: 'Interior',
  },
  {
    id: '5',
    image_url: '/images/venue/reset-vip-platforms.webp',
    alt: 'Raised VIP Booths',
    category: 'VIP',
  },
  {
    id: '6',
    image_url: '/images/venue/reset-indoor-outdoor-patio.webp',
    alt: 'Indoor-Outdoor Patio Flow',
    category: 'Rooftop',
  },
]

export default function GalleryContent({ initialImages = [] }: { initialImages?: GalleryImage[] }) {
  const galleryImages = initialImages.length > 0 ? initialImages : defaultImages

  const getMasonryHeight = (index: number) => {
    const heights = ['h-64', 'h-80', 'h-72', 'h-96']
    return heights[index % heights.length]
  }

  const [layout, setLayout] = useState<'grid' | 'masonry'>('masonry')
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* 1. CONTROLS & TOGGLE */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-8">
        <div>
          <h2 className="text-[#C59D24] font-bold tracking-[0.3em] uppercase text-xs mb-2">
            Inside the Venue
          </h2>
          <p className="font-sans text-slate-400 max-w-lg">
            Photos from our open-air patio, indoor lounge, VIP booths, and weekend DJ sets in Midtown Houston.
          </p>
        </div>

        <div className="flex p-1 bg-white/5 rounded-lg border border-white/10 mt-6 md:mt-0">
          <button
            type="button"
            onClick={() => setLayout('masonry')}
            className={`flex items-center gap-2 px-6 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${layout === 'masonry'
                ? 'bg-[#C59D24] text-black shadow-lg'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 3h7v7H3z" />
              <path d="M14 3h7v13h-7z" />
              <path d="M14 21h7v-1h-7z" />
              <path d="M3 21h7v-7H3z" />
            </svg>
            Masonry
          </button>
          <button
            type="button"
            onClick={() => setLayout('grid')}
            className={`flex items-center gap-2 px-6 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${layout === 'grid'
                ? 'bg-[#C59D24] text-black shadow-lg'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            Grid
          </button>
        </div>
      </div>

      {/* 2. GALLERY LAYOUTS */}
      {layout === 'masonry' && (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 animate-in fade-in duration-700">
          {galleryImages.map((img, index) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              className="break-inside-avoid relative group cursor-pointer rounded-xl overflow-hidden border border-white/5 hover:border-[#C59D24]/50 transition-all"
            >
              <div className={`relative w-full ${getMasonryHeight(index)}`}>
                <Image
                  src={img.image_url}
                  alt={img.alt || `Reset HTX Midtown Houston Rooftop Lounge Photo ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-[#C59D24] border border-[#C59D24] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {layout === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-700">
          {galleryImages.map((img, index) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              className="relative aspect-square group cursor-pointer rounded-xl overflow-hidden border border-white/5 hover:border-[#C59D24]/50 transition-all"
            >
              <Image
                src={img.image_url}
                alt={img.alt || `Reset HTX Midtown Houston Rooftop Lounge Photo ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                <span className="text-[#C59D24] text-xs font-bold uppercase tracking-widest mb-2">
                  {img.category || 'Gallery'}
                </span>
                <h3 className="text-white font-heading text-xl">{img.alt || 'Reset HTX'}</h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. LIGHTBOX MODAL */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-100 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300"
        >
          <button
            type="button"
            aria-label="Close photo"
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-[#C59D24] transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-[80vh]"
          >
            <Image
              src={selectedImage.image_url}
              alt={selectedImage.alt || 'Reset HTX Gallery Photo'}
              fill
              className="object-contain"
            />
            <div className="absolute bottom-0 left-0 w-full p-4 text-center">
              <h3 className="text-white font-heading text-2xl">
                {selectedImage.alt || 'Reset HTX'}
              </h3>
              <p className="text-[#C59D24] text-xs uppercase tracking-widest">
                {selectedImage.category || 'Gallery'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
