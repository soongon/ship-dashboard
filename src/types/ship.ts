export type ShipType = 'CONTAINER' | 'LNG' | 'VLCC' | 'BULK'

export interface Block {
  id: string
  name: string
  progress: number
}

export interface Ship {
  id: string
  name: string
  shipType: ShipType
  progress: number
  delayedDays: number
  blocks?: Block[]
}

export const SHIP_TYPE_LABEL: Record<ShipType, string> = {
  CONTAINER: '컨테이너선',
  LNG: 'LNG 운반선',
  VLCC: 'VLCC 원유운반선',
  BULK: '벌크선',
}
