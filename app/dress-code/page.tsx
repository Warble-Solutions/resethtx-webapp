import type { Metadata } from 'next'
import DressCodeClient from './DressCodeClient'
import JsonLd from '@/app/components/JsonLd'
import { DRESS_CODE_FAQS, getFaqSchema, getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Dress Code & 21+ Entry Rules in Midtown Houston',
  description:
    'Check the Upscale Chic dress code and 21+ physical ID rules before heading to Reset HTX at 606 Dennis St in Midtown Houston, from afternoon patio hours to late night.',
  path: '/dress-code',
})

export default function DressCodePage() {
  return (
    <>
      <JsonLd
        schema={[
          getFaqSchema(DRESS_CODE_FAQS, '/dress-code'),
          getBreadcrumbSchema([{ name: 'Dress Code', path: '/dress-code' }]),
        ]}
      />
      <DressCodeClient />
    </>
  )
}
