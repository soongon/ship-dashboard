import { useQuery } from '@tanstack/vue-query'
import type { Ship } from '@/types/ship'
import { MOCK_SHIPS } from '@/types/mock'

// 사내 API가 준비되면 fetch('/api/ships')로 교체
async function fetchShips(): Promise<Ship[]> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_SHIPS
}

async function fetchShip(id: string): Promise<Ship | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return MOCK_SHIPS.find((s) => s.id === id)
}

export function useShips() {
  return useQuery<Ship[]>({
    queryKey: ['ships'],
    queryFn: fetchShips,
    staleTime: 30_000,
  })
}

export function useShip(id: string) {
  return useQuery<Ship | undefined>({
    queryKey: ['ships', id],
    queryFn: () => fetchShip(id),
    staleTime: 30_000,
  })
}
