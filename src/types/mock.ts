import type { Ship } from './ship'

export const MOCK_SHIPS: Ship[] = [
  {
    id: 'H2025-001',
    name: '초대형 컨테이너선 1호',
    shipType: 'CONTAINER',
    progress: 62,
    delayedDays: 0,
    blocks: [
      { id: 'B1', name: '선수 블록', progress: 80 },
      { id: 'B2', name: '중앙 블록', progress: 65 },
      { id: 'B3', name: '엔진룸 블록', progress: 50 },
      { id: 'B4', name: '선미 블록', progress: 45 },
    ],
  },
  {
    id: 'H2025-002',
    name: 'LNG 운반선 7호',
    shipType: 'LNG',
    progress: 38,
    delayedDays: 5,
    blocks: [
      { id: 'B1', name: '카고탱크 #1', progress: 45 },
      { id: 'B2', name: '카고탱크 #2', progress: 40 },
      { id: 'B3', name: '엔진룸 블록', progress: 30 },
    ],
  },
  {
    id: 'H2025-003',
    name: 'VLCC 원유운반선 3호',
    shipType: 'VLCC',
    progress: 81,
    delayedDays: 0,
    blocks: [
      { id: 'B1', name: '카고 블록 A', progress: 90 },
      { id: 'B2', name: '카고 블록 B', progress: 85 },
      { id: 'B3', name: '엔진룸 블록', progress: 70 },
    ],
  },
  {
    id: 'H2025-004',
    name: '대형 벌크선 12호',
    shipType: 'BULK',
    progress: 24,
    delayedDays: 12,
    blocks: [
      { id: 'B1', name: '카고홀드 #1', progress: 30 },
      { id: 'B2', name: '카고홀드 #2', progress: 25 },
      { id: 'B3', name: '카고홀드 #3', progress: 20 },
      { id: 'B4', name: '엔진룸 블록', progress: 18 },
    ],
  },
  {
    id: 'H2025-005',
    name: 'LNG 운반선 8호',
    shipType: 'LNG',
    progress: 92,
    delayedDays: 0,
    blocks: [
      { id: 'B1', name: '카고탱크 #1', progress: 95 },
      { id: 'B2', name: '카고탱크 #2', progress: 95 },
      { id: 'B3', name: '엔진룸 블록', progress: 88 },
    ],
  },
  {
    id: 'H2025-006',
    name: '초대형 컨테이너선 2호',
    shipType: 'CONTAINER',
    progress: 15,
    delayedDays: 3,
    blocks: [
      { id: 'B1', name: '선수 블록', progress: 20 },
      { id: 'B2', name: '중앙 블록', progress: 15 },
    ],
  },
]
