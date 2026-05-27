<script setup lang="ts">
import { ref } from 'vue'

interface Ship {
  id: string
  name: string
  progress: number
}

const ships = ref<Ship[]>([
  { id: 'H2025-001', name: '초대형 컨테이너선 1호', progress: 62 },
  { id: 'H2025-002', name: 'LNG 운반선 7호', progress: 38 },
  { id: 'H2025-003', name: 'VLCC 원유운반선 3호', progress: 81 },
])
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-slate-200 bg-white shadow-sm">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div class="flex items-center gap-3">
          <span class="text-2xl">🚢</span>
          <div>
            <h1 class="text-lg font-bold text-slate-800">선박 건조 진행 현황</h1>
            <p class="text-xs text-slate-500">총 {{ ships.length }}척</p>
          </div>
        </div>
      </div>
    </header>
    <main class="mx-auto max-w-7xl px-6 py-6">
      <ul class="space-y-2">
        <li
          v-for="ship in ships"
          :key="ship.id"
          class="rounded-lg bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200 flex items-center justify-between"
        >
          <span class="font-medium text-slate-800">{{ ship.name }}</span>
          <span
            class="text-sm font-semibold tabular-nums"
            :class="ship.progress >= 80 ? 'text-emerald-600' : 'text-slate-600'"
          >
            {{ ship.progress }}%
          </span>
        </li>
      </ul>
    </main>
  </div>
</template>
