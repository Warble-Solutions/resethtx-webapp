import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createPublicClient } from '@/utils/supabase/public'
import JsonLd from '@/app/components/JsonLd'
import { getEventSchema, getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'
import EventDetailClient from './EventDetailClient'

export const revalidate = 3600

interface PageProps {
    params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params
    const supabase = createPublicClient()
    const { data: event } = await supabase
        .from('events')
        .select('id, title, date, description, image_url, category')
        .eq('id', id)
        .single()

    if (!event) {
        return {
            title: 'Event Not Found',
            robots: { index: false, follow: false },
        }
    }

    const formattedDate = new Date(`${String(event.date).slice(0, 10)}T12:00:00Z`).toLocaleDateString(
        'en-US',
        { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/Chicago' }
    )

    const cleanDbDescription = event.description
        ? event.description.replace(/[\u2014\u2013]/g, ', ').replace(/\s+/g, ' ').trim().slice(0, 155)
        : ''

    const description =
        cleanDbDescription ||
        `Get tickets, free RSVPs, or VIP bottle tables for ${event.title} on ${formattedDate} at Reset HTX Rooftop Lounge in Midtown Houston.`

    return buildPageMetadata({
        title: `${event.title} (${formattedDate}) in Midtown Houston`,
        socialTitle: `${event.title} (${formattedDate}) | Reset HTX Midtown Houston`,
        description,
        path: `/events/${event.id}`,
        image: event.image_url,
        imageAlt: `${event.title} at Reset HTX in Midtown Houston`,
    })
}

export default async function EventDetailPage({ params }: PageProps) {
    const { id } = await params
    const supabase = createPublicClient()
    const { data: event } = await supabase
        .from('events')
        .select('*')
        .eq('id', id)
        .single()

    if (!event) {
        notFound()
    }

    return (
        <>
            <JsonLd
                schema={[
                    getEventSchema(event),
                    getBreadcrumbSchema([
                        { name: 'Events Calendar', path: '/events' },
                        { name: event.title, path: `/events/${event.id}` },
                    ]),
                ]}
            />
            <EventDetailClient event={event} />
        </>
    )
}
