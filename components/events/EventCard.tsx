import Link from 'next/link'
import type { Event } from '@/types'
import PromotionBadge from '@/components/common/PromotionBadge'

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })
}

export default function EventCard({ event }: { event: Event }) {
  const mainEvent = event.bouts.find(b => b.isMainEvent)

  return (
    <Link href={`/events/${event.id}`}>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <PromotionBadge promotion={event.promotion} />
          <span className="text-xs text-[#666666]">{formatDate(event.date)}</span>
        </div>
        <h3 className="text-lg font-bold text-[#111111] mb-1">{event.title}</h3>
        <p className="text-sm text-[#666666] mb-3">{event.venue}（{event.prefecture}）</p>
        {mainEvent && (
          <div className="bg-[#F0F2F5] rounded p-2 text-center">
            <p className="text-xs text-[#666666] mb-1">メインイベント</p>
            <p className="font-bold text-sm text-[#111111]">
              {mainEvent.fighter1} vs {mainEvent.fighter2}
            </p>
            {mainEvent.isTitle && mainEvent.titleName && (
              <p className="text-xs text-[#CC0000] mt-1">{mainEvent.titleName}</p>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
