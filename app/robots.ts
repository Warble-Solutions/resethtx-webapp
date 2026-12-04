import type { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://resethtx.com'

const PRIVATE_PATHS = [
  '/admin',
  '/admin/',
  '/api/',
  '/checkout',
  '/checkout/',
  '/cancel',
  '/cancel/',
  '/reset-booking/result',
]

export default function robots(): MetadataRoute.Robots {
  const allowedAgents = [
    '*',
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'PerplexityBot',
    'Google-Extended',
    'GoogleOther',
    'Applebot-Extended',
    'Amazonbot',
    'FacebookBot',
  ]

  return {
    rules: [
      ...allowedAgents.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: PRIVATE_PATHS,
      })),
      {
        userAgent: 'Bytespider',
        disallow: '/',
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  }
}
