import type { Promotion } from '@/types'

const BADGE_STYLES: Record<Promotion, string> = {
  'RIZIN': 'bg-red-600 text-white',
  'K-1': 'bg-blue-800 text-white',
  'UFC': 'bg-gray-900 text-white',
  'ONE': 'bg-yellow-500 text-black',
  'DEEP': 'bg-green-700 text-white',
  'その他': 'bg-gray-500 text-white',
}

export default function PromotionBadge({ promotion }: { promotion: Promotion }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${BADGE_STYLES[promotion]}`}>
      {promotion}
    </span>
  )
}
