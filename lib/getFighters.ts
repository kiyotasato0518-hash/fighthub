import fightersData from '@/data/fighters.json'
import type { Fighter } from '@/types'

export function getAllFighters(): Fighter[] {
  return fightersData as Fighter[]
}

export function getFighterById(id: string): Fighter | undefined {
  return (fightersData as Fighter[]).find(f => f.id === id)
}

export function getFeaturedFighters(limit?: number): Fighter[] {
  const featured = (fightersData as Fighter[]).filter(f => f.isFeatured)
  return limit ? featured.slice(0, limit) : featured
}
