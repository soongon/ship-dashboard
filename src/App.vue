<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Ship } from '@/types/ship'
import ShipCard from '@/components/ShipCard.vue'
import SearchBox from '@/components/SearchBox.vue'

const ships = ref<Ship[]>([
  { id: 'H2025-001', name: '초대형 컨테이너선 1호', shipType: 'CONTAINER', progress: 62, delayedDays: 0 },
  { id: 'H2025-002', name: 'LNG 운반선 7호', shipType: 'LNG', progress: 38, delayedDays: 5 },
  { id: 'H2025-003', name: 'VLCC 원유운반선 3호', shipType: 'VLCC', progress: 81, delayedDays: 0 },
  { id: 'H2025-004', name: '대형 벌크선 12호', shipType: 'BULK', progress: 24, delayedDays: 12 },
])
const keyword = ref('')

const avgProgress = computed(() =>
  ships.value.length
    ? Math.round(ships.value.reduce((s, v) => s + v.progress, 0) / ships.value.length)
    : 0,
)

const filtered = computed(() =>
  ships.value.filter((s) =>
    keyword.value ? s.name.includes(keyword.value) || s.id.includes(keyword.value) : true,
  ),
)

watch(keyword, (now) => console.log('검색어 변경:', now))
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-slate-200 bg-white shadow-sm">
      <div class="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="text-2xl">🚢</span>
          <h1 class="text-lg font-bold text-slate-800">선박 건조 진행 현황</h1>
        </div>
        <span class="text-sm text-slate-600">평균 진행률 <b class="text-brand-600">{{ avgProgress }}%</b></span>
      </div>
    </header>
    <main class="mx-auto max-w-7xl px-6 py-6 space-y-4">
      <SearchBox v-model="keyword" />
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ShipCard v-for="ship in filtered" :key="ship.id" :ship="ship" />
      </div>
    </main>
  </div>
</template>
