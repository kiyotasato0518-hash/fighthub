export const AFFILIATE_IDS = {
  eplus: 'YOUR_EPLUS_ID',
  pia: 'YOUR_PIA_ID',
  abema: 'YOUR_ABEMA_ID',
  unext: 'YOUR_UNEXT_ID',
  amazon: 'YOUR_AMAZON_ASSOCIATE_TAG',
  rakuten: 'YOUR_RAKUTEN_AFFILIATE_ID',
} as const

export function buildAffiliateUrl(baseUrl: string, service: keyof typeof AFFILIATE_IDS): string {
  const id = AFFILIATE_IDS[service]
  if (!id || id.startsWith('YOUR_')) return baseUrl
  const url = new URL(baseUrl)
  url.searchParams.set('af', id)
  return url.toString()
}
