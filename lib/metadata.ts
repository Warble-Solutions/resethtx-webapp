import type { Metadata } from 'next'

export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://resethtx.com'
export const DEFAULT_OG_IMAGE = '/images/venue/og-hero-1200x630.jpg'
export const DEFAULT_OG_ALT = 'Reset HTX Rooftop Lounge and Cocktail Bar in Midtown Houston'

interface BuildPageMetadataOptions {
  title: string
  description: string
  path: string
  socialTitle?: string
  image?: string | null
  imageAlt?: string
  useAbsoluteTitle?: boolean
}

export function buildPageMetadata({
  title,
  description,
  path,
  socialTitle,
  image,
  imageAlt,
  useAbsoluteTitle = false,
}: BuildPageMetadataOptions): Metadata {
  const fullSocialTitle =
    socialTitle || (title.includes('Reset HTX') ? title : `${title} | Reset HTX`)
  const resolvedImage = image || DEFAULT_OG_IMAGE
  const isDefaultOg = resolvedImage === DEFAULT_OG_IMAGE

  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: 'Reset HTX',
      url: path,
      title: fullSocialTitle,
      description,
      images: [
        isDefaultOg
          ? {
              url: DEFAULT_OG_IMAGE,
              width: 1200,
              height: 630,
              alt: imageAlt || DEFAULT_OG_ALT,
            }
          : {
              url: resolvedImage,
              alt: imageAlt || fullSocialTitle,
            },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullSocialTitle,
      description,
      images: [resolvedImage],
    },
  }
}
