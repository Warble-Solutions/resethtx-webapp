export const formatTime = (timeString: string | null): string => {
    if (!timeString) return '9:00 PM' // Default fallback
    const [h, m] = timeString.split(':')
    const hour = parseInt(h)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour)
    return `${displayHour}:${m} ${ampm}`
}

export const formatEventTime = (startTime: string | null, endTime?: string | null): string => {
    const start = formatTime(startTime)
    if (endTime) {
        return `${start} - ${formatTime(endTime)}`
    }
    return start
}

export const isEventPastOrEnded = (
    dateStr: string | null | undefined,
    startTime?: string | null,
    endTime?: string | null
): boolean => {
    if (!dateStr) return false
    const eventDay = String(dateStr).slice(0, 10)
    const nowHoustonStr = new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' })
    const nowHouston = new Date(nowHoustonStr)
    const todayHouston = `${nowHouston.getFullYear()}-${String(nowHouston.getMonth() + 1).padStart(2, '0')}-${String(nowHouston.getDate()).padStart(2, '0')}`

    if (eventDay < todayHouston) return true
    if (eventDay > todayHouston) return false

    const parseHour = (t?: string | null) => {
        if (!t) return null
        const [h, m] = t.split(':').map(Number)
        if (Number.isNaN(h)) return null
        return h * 60 + (Number.isNaN(m) ? 0 : m)
    }

    const startMin = parseHour(startTime)
    const endMin = parseHour(endTime)
    // Events ending after midnight (e.g., 02:00 AM) belong to tonight and haven't ended before midnight
    if (endMin !== null && startMin !== null && endMin < startMin) {
        return false
    }
    const cutoffMin = endMin ?? startMin
    if (cutoffMin === null) return false

    const nowMin = nowHouston.getHours() * 60 + nowHouston.getMinutes()
    return nowMin > cutoffMin
}
