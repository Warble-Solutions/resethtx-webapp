import type { Metadata } from 'next'
import ResetBookingClient from './ResetBookingClient'
import JsonLd from '@/app/components/JsonLd'
import { getEventByDate } from '@/app/actions/reservations'
import { getHoustonToday, getNextOpenDate } from '@/lib/houston-date'
import { getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
    title: 'Book Event Tickets, RSVPs & VIP Tables',
    description:
        'Pick a date to grab event tickets, guest list RSVPs, or VIP bottle tables at Reset HTX Rooftop Lounge at 606 Dennis St in Midtown Houston.',
    path: '/reset-booking',
})

export const revalidate = 600

export default async function ResetBookingPage() {
    const initialDate = getNextOpenDate(getHoustonToday())
    let initialEventInfo = { hasEvent: false, events: [] as Awaited<ReturnType<typeof getEventByDate>>['events'] }
    try {
        initialEventInfo = await getEventByDate(initialDate)
    } catch {
        // Fallback to client fetch on mount if DB unreachable at build time
    }

    return (
        <>
            <JsonLd
                schema={getBreadcrumbSchema([
                    { name: 'Book Event & Tables', path: '/reset-booking' },
                ])}
            />
            <ResetBookingClient
                initialDate={initialDate}
                initialEventInfo={initialEventInfo}
            />
        </>
    )
}
