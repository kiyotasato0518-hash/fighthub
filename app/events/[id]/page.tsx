import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllEvents, getEventById } from '@/lib/getEvents'
import PromotionBadge from '@/components/common/PromotionBadge'
import CountdownTimer from '@/components/events/CountdownTimer'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return getAllEvents().map(e => ({ id: e.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const event = getEventById(id)
  if (!event) return { title: 'イベントが見つかりません' }
  const mainBout = event.bouts.find(b => b.isMainEvent)
  const boutText = mainBout ? `${mainBout.fighter1} vs ${mainBout.fighter2}` : ''
  return {
    title: `${event.title} チケット・PPV情報`,
    description: `${event.title}（${formatDate(event.date)}・${event.venue}）の対戦カード、チケット購入、PPV配信情報。${boutText}`,
    openGraph: {
      title: `${event.title} | FightHub`,
      description: `${event.venue}で開催。${boutText}`,
    },
  }
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params
  const event = getEventById(id)
  if (!event) notFound()

  const mainBouts = event.bouts.filter(b => b.isMainEvent)
  const undercard = event.bouts.filter(b => !b.isMainEvent)

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <PromotionBadge promotion={event.promotion} />
          <span className="text-sm text-[#666666]">{formatDate(event.date)}</span>
        </div>
        <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
        <p className="text-[#666666]">{event.venue}（{event.prefecture}）</p>
        <CountdownTimer targetDate={event.date} />
      </div>

      {event.ticketServices.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">チケット購入</h2>
          <div className="flex flex-wrap gap-3">
            {event.ticketServices.map(ts => (
              <a
                key={ts.name}
                href={ts.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#003087] text-white px-6 py-3 rounded font-bold hover:bg-blue-900 transition-colors"
              >
                {ts.name}でチケットを買う
              </a>
            ))}
          </div>
          <p className="text-xs text-[#666666] mt-3">※外部サービスに移動します</p>
        </div>
      )}

      {event.ppvServices.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">PPV・配信で視聴</h2>
          <div className="flex flex-wrap gap-3">
            {event.ppvServices.map(ppv => (
              <a
                key={ppv.name}
                href={ppv.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#CC0000] text-white px-6 py-3 rounded font-bold hover:bg-red-700 transition-colors flex flex-col items-center"
              >
                <span>{ppv.name}で視聴</span>
                <span className="text-xs font-normal mt-1">
                  ¥{ppv.price.toLocaleString()}{ppv.isSubscription ? '（月額）' : '（PPV）'}
                </span>
              </a>
            ))}
          </div>
          <p className="text-xs text-[#666666] mt-3">※外部サービスに移動します</p>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold mb-4">対戦カード</h2>

        {mainBouts.map((bout, i) => (
          <div key={i} className="bg-[#003087] text-white rounded-lg p-4 mb-4">
            <p className="text-xs text-gray-300 mb-1">
              {bout.isTitle && bout.titleName ? bout.titleName : 'メインイベント'}
            </p>
            <p className="text-xs text-gray-400 mb-2">{bout.weightClass}</p>
            <div className="flex items-center justify-center gap-4 text-lg font-bold">
              <span className="text-right flex-1">{bout.fighter1}</span>
              <span className="text-[#CC0000] text-sm">vs</span>
              <span className="text-left flex-1">{bout.fighter2}</span>
            </div>
          </div>
        ))}

        {undercard.map((bout, i) => (
          <div key={i} className="border-b border-gray-100 py-3 last:border-b-0">
            <p className="text-xs text-[#666666] mb-1">{bout.weightClass}</p>
            <div className="flex items-center justify-center gap-4 font-bold text-sm">
              <span className="text-right flex-1">{bout.fighter1}</span>
              <span className="text-[#CC0000] text-xs">vs</span>
              <span className="text-left flex-1">{bout.fighter2}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
