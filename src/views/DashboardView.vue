<script setup lang="ts">
import { computed } from 'vue'
import { refDebounced } from '@vueuse/core'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import { useShips } from '@/composables/useShips'
import { useFilterStore } from '@/stores/filter'
import ShipCard from '@/components/ShipCard.vue'
import SearchBox from '@/components/SearchBox.vue'
import FilterBar from '@/components/FilterBar.vue'

const router = useRouter()

const filterStore = useFilterStore()
const { keyword, shipType, minProgress } = storeToRefs(filterStore)
const debouncedKeyword = refDebounced(keyword, 250)

const { data: ships, isLoading, isError, error, refetch } = useShips()

const filtered = computed(() => {
  const list = ships.value ?? []
  return list.filter((s) => {
    if (debouncedKeyword.value) {
      const k = debouncedKeyword.value.toLowerCase()
      if (!s.name.toLowerCase().includes(k) && !s.id.toLowerCase().includes(k)) {
        return false
      }
    }
    if (shipType.value !== 'ALL' && s.shipType !== shipType.value) return false
    if (s.progress < minProgress.value) return false
    return true
  })
})

const stats = computed(() => {
  const list = ships.value ?? []
  if (list.length === 0) return { total: 0, avgProgress: 0, delayed: 0, completed: 0 }
  const sum = list.reduce((s, v) => s + v.progress, 0)
  return {
    total: list.length,
    avgProgress: Math.round(sum / list.length),
    delayed: list.filter((s) => s.delayedDays > 0).length,
    completed: list.filter((s) => s.progress >= 80).length,
  }
})

function openShip(id: string) {
  router.push({ name: 'ship', params: { id } })
}
</script>

<template>
  <section class="space-y-6">
    <!-- 통계 카드 -->
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div class="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <p class="text-xs font-medium text-slate-500">전체 호선</p>
        <p class="mt-1 text-2xl font-bold text-slate-800 tabular-nums">{{ stats.total }}</p>
      </div>
      <div class="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <p class="text-xs font-medium text-slate-500">평균 진행률</p>
        <p class="mt-1 text-2xl font-bold text-brand-600 tabular-nums">{{ stats.avgProgress }}%</p>
      </div>
      <div class="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <p class="text-xs font-medium text-slate-500">완료 임박 (80% ↑)</p>
        <p class="mt-1 text-2xl font-bold text-emerald-600 tabular-nums">{{ stats.completed }}</p>
      </div>
      <div class="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <p class="text-xs font-medium text-slate-500">지연 호선</p>
        <p class="mt-1 text-2xl font-bold text-red-600 tabular-nums">{{ stats.delayed }}</p>
      </div>
    </div>

    <!-- 검색 + 필터 -->
    <div class="space-y-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div class="flex items-center gap-3">
        <SearchBox v-model="keyword" />
        <button
          class="rounded-lg px-3 py-2 text-xs font-medium text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50"
          @click="refetch()"
        >
          🔄 새로고침
        </button>
      </div>
      <FilterBar v-model:shipType="shipType" v-model:minProgress="minProgress" />
    </div>

    <!-- 본문 -->
    <div v-if="isLoading" class="rounded-xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">
      불러오는 중…
    </div>
    <div
      v-else-if="isError"
      class="rounded-xl bg-red-50 p-8 text-center text-red-700 ring-1 ring-red-200"
    >
      {{ error?.message ?? '데이터를 불러오지 못했습니다.' }}
    </div>
    <div v-else-if="filtered.length === 0" class="rounded-xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">
      조건에 맞는 호선이 없습니다.
    </div>
    <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ShipCard
        v-for="ship in filtered"
        :key="ship.id"
        :ship="ship"
        @select="openShip"
      />
    </div>
  </section>
</template>
