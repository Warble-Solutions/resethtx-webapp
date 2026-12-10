import type { Metadata } from 'next'
import PrivateEventsClient from './PrivateEventsClient'
import JsonLd from '@/app/components/JsonLd'
import { getPrivateEventsServiceSchema, getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
    title: 'Private Events, Corporate Mixers & Rooftop Buyouts (10 to 450 Guests)',
    description:
        'Book a private section or full rooftop buyout for 10 to 450 guests at Reset HTX in Midtown Houston, with Downtown skyline views, catering, custom packages, DJ sound, and door valet.',
    path: '/private-events',
})

export default function PrivateEventsPage() {
    return (
        <>
            <JsonLd
                schema={[
                    getPrivateEventsServiceSchema(),
                    getBreadcrumbSchema([{ name: 'Private Events', path: '/private-events' }]),
                ]}
            />
            <PrivateEventsClient />
        </>
    )
}
