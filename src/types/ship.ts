export type ShipType = 'CONTAINER' | 'LNG' | 'VLCC' | 'BULK'

export interface Ship {
  id: string
  name: string
  shipType: ShipType
  progress: number
  delayedDays: number
}
