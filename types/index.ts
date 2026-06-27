export type Promotion = 'RIZIN' | 'K-1' | 'UFC' | 'ONE' | 'DEEP' | 'その他'

export interface Bout {
  fighter1: string
  fighter2: string
  weightClass: string
  isMainEvent: boolean
  isTitle?: boolean
  titleName?: string
}

export interface PPVService {
  name: 'ABEMA' | 'U-NEXT' | 'Lemino' | 'WOWOW'
  url: string
  price: number
  isSubscription: boolean
}

export interface Event {
  id: string
  title: string
  promotion: Promotion
  date: string
  venue: string
  prefecture: string
  bouts: Bout[]
  ticketServices: {
    name: string
    url: string
  }[]
  ppvServices: PPVService[]
  imageUrl?: string
  status: 'upcoming' | 'live' | 'finished'
}

export interface FightRecord {
  result: 'win' | 'loss' | 'draw' | 'nc'
  opponent: string
  method: string
  round: number
  date: string
  event: string
}

export interface Fighter {
  id: string
  name: string
  nameKana: string
  nameEn: string
  nickname?: string
  weightClass: string
  record: { wins: number; losses: number; draws: number; nc: number }
  nationality: string
  gym: string
  style: string
  height?: number
  reach?: number
  birthdate?: string
  imageUrl?: string
  tapologyUrl?: string
  recentFights: FightRecord[]
  isFeatured: boolean
}

export interface Product {
  id: string
  name: string
  category: 'tshirt' | 'gloves' | 'shorts' | 'book' | 'other'
  promotion?: Promotion
  fighter?: string
  affiliateUrl: string
  price: number
  imageUrl: string
  shop: 'amazon' | 'rakuten'
}
