'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday } from 'date-fns'
import EventModal from '../components/EventModal'
import { formatEventTime } from '../utils/format'

interface Event {
    id: string
    title: string
    date: string
    time: string | null
    end_time?: string | null
    image_url: string | null
    description: string | null
    tickets: number
    is_external_event?: boolean
    external_url?: string
    ticket_price?: number
    ticket_capacity?: number
    category?: string
    is_sold_out?: boolean
}

export default function EventsContent({ events }: { events: Event[] }) {
    const [viewMode, setViewMode] = useState<'calendar' | 'list' | 'grid'>('calendar')
    const [currentMonth, setCurrentMonth] = useState(() => {
        const todayStr = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })
        const upcoming = [...events]
            .filter(e => String(e.date).slice(0, 10) >= todayStr)
            .sort((a, b) => a.date.localeCompare(b.date))
        if (upcoming.length > 0) {
            const [year, month] = upcoming[0].date.slice(0, 10).split('-').map(Number)
            return new Date(year, month - 1, 1)
        }
        return new Date()
    })
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)

    // --- CALENDAR LOGIC ---
    const monthStart = startOfMonth(currentMonth)
    const monthEnd = endOfMonth(monthStart)
    const startDate = startOfWeek(monthStart)
    const endDate = endOfWeek(monthEnd)
    const calendarDays = eachDayOfInterval({ start: startDate, end: endDate })

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1))
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1))
    const getEventsForDay = (day: Date) =>
        events.filter(e => isSameDay(new Date(`${String(e.date).slice(0, 10)}T12:00:00`), day))

    // Filter for List/Grid views (Future + Today only)
    const upcomingEvents = events.filter(event => {
        const todayStr = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })
        return String(event.date).slice(0, 10) >= todayStr
    })

    return (
        <div>
            {/* --- TABS NAVIGATION --- */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                <h2 className="text-2xl font-bold text-white border-l-4 border-[#D4AF37] pl-4 font-heading">
                    {viewMode === 'calendar' ? format(currentMonth, 'MMMM yyyy') : 'All Upcoming Events'}
                </h2>

                <div className="flex p-1 bg-white/5 rounded-lg border border-white/10">
                    {(['calendar', 'list', 'grid'] as const).map((mode) => (
                        <button
                            key={mode}
                            onClick={() => setViewMode(mode)}
                            className={`
                        px-6 py-2 rounded-md text-sm font-bold uppercase tracking-wider transition-all cursor-pointer
                        ${viewMode === mode
                                    ? 'bg-[#D4AF37] text-black shadow-lg'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }
                    `}
                        >
                            {mode}
                        </button>
                    ))}
                </div>
            </div>

            {/* --- VIEW 1: CALENDAR VIEW --- */}
            {viewMode === 'calendar' && (
                <div className="animate-in fade-in duration-500">
                    <div className="flex justify-end mb-4 gap-2">
                        <button onClick={prevMonth} className="px-4 py-2 border border-white/20 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-colors rounded cursor-pointer">← Prev</button>
                        <button onClick={nextMonth} className="px-4 py-2 border border-white/20 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-colors rounded cursor-pointer">Next →</button>
                    </div>

                    <div className="grid grid-cols-7 border border-white/10 bg-[#0a0a0a]">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="p-2 sm:p-4 border-b border-r border-white/10 text-center font-bold text-slate-500 text-[10px] sm:text-sm tracking-widest uppercase bg-white/5">
                                {day}
                            </div>
                        ))}

                        {calendarDays.map((day) => {
                            const dayEvents = getEventsForDay(day)
                            const isCurrent = isSameMonth(day, currentMonth)

                            return (
                                <div key={day.toISOString()} className={`min-h-[120px] sm:min-h-[160px] flex flex-col border-b border-r border-white/10 relative ${!isCurrent ? 'bg-black/40 opacity-50' : ''}`}>
                                    <div className="absolute top-2 right-2 z-10">
                                        <span className={`text-xs sm:text-sm font-bold flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full shadow-md ${isToday(day) ? 'bg-[#D4AF37] text-black' : 'bg-black/50 text-slate-300'}`}>
                                            {format(day, 'd')}
                                        </span>
                                    </div>

                                    <div className="flex-1 flex flex-col w-full h-full">
                                        {dayEvents.length > 0 ? (
                                            dayEvents.map(ev => (
                                                <div
                                                    key={ev.id}
                                                    onClick={() => setSelectedEvent(ev)}
                                                    className="relative flex-1 w-full min-h-[60px] overflow-hidden group border-t border-white/10 first:border-t-0 hover:z-20 cursor-pointer"
                                                >
                                                    {ev.image_url ? (
                                                        <Image
                                                            src={ev.image_url}
                                                            alt={`${ev.title} at Reset HTX`}
                                                            fill
                                                            sizes="(max-width: 768px) 15vw, 180px"
                                                            className="object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
                                                        />
                                                    ) : (
                                                        <div className="absolute inset-0 bg-slate-900" />
                                                    )}

                                                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-2 pointer-events-none">
                                                        <span className="text-[#D4AF37] text-[10px] font-bold uppercase leading-none mb-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                                            {formatEventTime(ev.time, ev.end_time)}
                                                        </span>
                                                        <p className="font-heading text-xs md:text-sm text-white truncate w-full leading-tight shadow-black drop-shadow-md">
                                                            {ev.title}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="flex-1" />
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            )}

            {/* --- VIEW 2: LIST VIEW (Always in SSR DOM via sr-only when inactive so crawlers index full event copy + links) --- */}
            <div
                className={
                    viewMode === 'list'
                        ? 'flex flex-col gap-4 animate-in fade-in duration-500'
                        : 'sr-only'
                }
            >
                {upcomingEvents.map((event) => (
                    <article
                        key={event.id}
                        className="group flex flex-col md:flex-row items-center gap-6 bg-[#0a0a0a] border border-white/10 p-4 rounded-xl hover:border-[#D4AF37]/50 transition-all"
                    >
                        {/* Date Box */}
                        <div className="shrink-0 w-full md:w-24 h-24 bg-white/5 rounded-lg flex flex-col items-center justify-center border border-white/5 group-hover:border-[#D4AF37] transition-colors">
                            <span className="text-[#D4AF37] text-sm font-bold uppercase">{format(new Date(`${String(event.date).slice(0, 10)}T12:00:00`), 'MMM')}</span>
                            <span className="text-3xl font-heading font-bold text-white">{format(new Date(`${String(event.date).slice(0, 10)}T12:00:00`), 'd')}</span>
                        </div>

                        {/* Image (Small) */}
                        <div className="relative w-full md:w-40 aspect-square rounded-lg overflow-hidden hidden md:block">
                            {event.image_url && (
                                <Image
                                    src={event.image_url}
                                    alt={`${event.title} at Reset HTX Houston`}
                                    fill
                                    sizes="160px"
                                    className="object-cover"
                                />
                            )}
                        </div>

                        <div className="flex-1 text-center md:text-left">
                            <div className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-2 flex flex-wrap gap-2 items-center justify-center md:justify-start">
                                <span>{event.category || 'Nightlife'}</span>
                                {event.is_sold_out && <span className="bg-red-500 text-white px-2 py-0.5 rounded text-[10px]">SOLD OUT</span>}
                            </div>
                            <p className="text-slate-400 text-xs font-bold uppercase mb-1">{formatEventTime(event.time, event.end_time)}</p>
                            <h3 className="text-xl font-heading font-bold text-white">
                                <Link href={`/events/${event.id}`} className="hover:text-[#D4AF37] transition-colors">
                                    {event.title}
                                </Link>
                            </h3>
                            {event.description && (
                                <p className="text-slate-400 text-sm line-clamp-2 mt-1">{event.description}</p>
                            )}
                        </div>

                        {/* Action */}
                        <button
                            onClick={() => setSelectedEvent(event)}
                            className="w-full md:w-auto bg-white text-black hover:bg-[#D4AF37] font-bold py-3 px-8 rounded-lg transition-colors text-sm uppercase tracking-wide cursor-pointer"
                        >
                            Details
                        </button>
                    </article>
                ))}
            </div>

            {/* --- VIEW 3: GRID VIEW --- */}
            {viewMode === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
                    {upcomingEvents.map((event) => (
                        <div
                            key={event.id}
                            onClick={() => setSelectedEvent(event)}
                            className="group bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                        >
                            <div className="relative aspect-square w-full overflow-hidden">
                                {event.image_url ? (
                                    <Image
                                        src={event.image_url}
                                        alt={`${event.title} at Reset HTX Midtown Houston`}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-700">No Image</div>
                                )}
                                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-[#D4AF37] text-white px-4 py-2 rounded text-center">
                                    <span className="block text-xs font-bold uppercase text-[#D4AF37]">{format(new Date(`${String(event.date).slice(0, 10)}T12:00:00`), 'MMM')}</span>
                                    <span className="block text-2xl font-bold font-heading">{format(new Date(`${String(event.date).slice(0, 10)}T12:00:00`), 'd')}</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-2 flex flex-wrap gap-2 items-center">
                                    <span>{event.category || 'Nightlife'}</span>
                                </div>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{formatEventTime(event.time, event.end_time)}</p>
                                <h3 className="text-2xl font-heading font-bold text-white leading-tight mb-4">
                                    <Link href={`/events/${event.id}`} onClick={(e) => e.stopPropagation()} className="hover:text-[#D4AF37] transition-colors">
                                        {event.title}
                                    </Link>
                                </h3>
                                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                                    <span className="text-slate-400 text-xs uppercase font-bold">
                                        {event.is_sold_out
                                            ? 'Sold Out'
                                            : (event.ticket_capacity || 0) > 0
                                                ? `${event.ticket_capacity} Tickets`
                                                : 'RSVP / VIP Tables'}
                                    </span>
                                    <Link
                                        href={`/events/${event.id}`}
                                        onClick={(e) => e.stopPropagation()}
                                        className="text-white hover:text-[#D4AF37] font-bold text-sm uppercase tracking-wide transition-colors"
                                    >
                                        Details &rarr;
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <EventModal
                isOpen={!!selectedEvent}
                onClose={() => setSelectedEvent(null)}
                event={selectedEvent}
            />
        </div>
    )
}
