import Link from 'next/link'
import { getUpcomingEvents } from '@/lib/getEvents'
import { getFeaturedFighters } from '@/lib/getFighters'
import EventCard from '@/components/events/EventCard'
import PromotionBadge from '@/components/common/PromotionBadge'
import CountdownTimer from '@/components/events/CountdownTimer'

export default function HomePage() {
  const upcomingEvents = getUpcomingEvents(6)
  const featuredFighters = getFeaturedFighters(8)
  const nextEvent = upcomingEvents[0]
  const nextMainBout = nextEvent?.bouts.find(b => b.isMainEvent)

  return (
    <div>
      {nextEvent && (
        <section className="bg-[#003087] text-white py-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <PromotionBadge promotion={nextEvent.promotion} />
            <h1 className="text-3xl md:text-4xl font-bold mt-3">{nextEvent.title}</h1>
            <p className="text-gray-300 mt-2">{nextEvent.venue}（{nextEvent.prefecture}）</p>
            <CountdownTimer targetDate={nextEvent.date} />
            {nextMainBout && (
              <div className="mt-6">
                <p className="text-sm text-gray-400">メインイベント</p>
                <p className="text-2xl font-bold mt-1">
                  {nextMainBout.fighter1} vs {nextMainBout.fighter2}
                </p>
                {nextMainBout.isTitle && nextMainBout.titleName && (
                  <p className="text-[#CC0000] text-sm mt-1">{nextMainBout.titleName}</p>
                )}
              </div>
            )}
            <Link
              href={`/events/${nextEvent.id}`}
              className="inline-block mt-6 bg-[#CC0000] text-white px-6 py-3 rounded font-bold hover:bg-red-700 transition-colors"
            >
              チケット・PPV情報を見る
            </Link>
          </div>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">直近のイベント</h2>
          <Link href="/events" className="text-sm text-[#003087] hover:underline">すべて見る →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {upcomingEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-10">
        <h2 className="text-2xl font-bold mb-6">注目の選手</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {featuredFighters.map(fighter => (
            <div
              key={fighter.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 min-w-[180px] flex-shrink-0"
            >
              <div className="w-16 h-16 bg-[#F0F2F5] rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-[#003087]">
                {fighter.name.charAt(0)}
              </div>
              <p className="font-bold text-sm text-center">{fighter.name}</p>
              {fighter.nickname && (
                <p className="text-xs text-[#666666] text-center mt-0.5">{fighter.nickname}</p>
              )}
              <p className="text-xs text-[#666666] text-center mt-1">
                {fighter.record.wins}勝 {fighter.record.losses}敗 {fighter.record.draws}分
              </p>
              <p className="text-xs text-center mt-1">
                <span className="text-[#666666]">{fighter.weightClass}</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
