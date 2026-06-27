import eventsData from '@/data/events.json'
import type { Event } from '@/types'

export function getAllEvents(): Event[] {
  return eventsData as Event[]
}

export function getEventById(id: string): Event | undefined {
  return (eventsData as Event[]).find(e => e.id === id)
}

export function getUpcomingEvents(limit?: number): Event[] {
  const now = new Date()
  const upcoming = (eventsData as Event[])
    .filter(e => new Date(e.date) > now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  return limit ? upcoming.slice(0, limit) : upcoming
}
