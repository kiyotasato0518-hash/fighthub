import type { Metadata } from 'next'
import { getAllEvents } from '@/lib/getEvents'
import EventCard from '@/components/events/EventCard'

export const metadata: Metadata = {
  title: 'イベント一覧',
  description: 'RIZIN・K-1・UFCなど格闘技イベントの開催スケジュール一覧。チケット・PPV情報付き。',
}

export default function EventsPage() {
  const events = getAllEvents().sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">イベント一覧</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  )
}
