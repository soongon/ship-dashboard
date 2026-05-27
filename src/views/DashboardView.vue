<script setup lang="ts">
import { computed } from 'vue'
import { refDebounced } from '@vueuse/core'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import { useShips } from '@/composables/useShips'
import { useFilterStore } from '@/stores/filter'
import ShipCard from '@/components/ShipCard.vue'
import SearchBox from '@/components/SearchBox.vue'

const router = useRouter()
const filterStore = useFilterStore()
const { keyword } = storeToRefs(filterStore)
const debouncedKeyword = refDebounced(keyword, 250)

const { data: ships, isLoading, isError, error, refetch } = useShips()

const filtered = computed(() => {
  const list = ships.value ?? []
  if (!debouncedKeyword.value) return list
  const k = debouncedKeyword.value.toLowerCase()
  return list.filter(
    (s) => s.name.toLowerCase().includes(k) || s.id.toLowerCase().includes(k),
  )
})

function openShip(id: string) {
  router.push({ name: 'ship', params: { id } })
}
</script>

<template>
  <section class="space-y-4">
    <div class="flex gap-3">
      <SearchBox v-model="keyword" />
      <button
        class="rounded-lg px-3 py-2 text-xs font-medium text-slate-500 ring-1 ring-slate-200 hover:bg-white"
        @click="refetch()"
      >🔄 새로고침</button>
    </div>

    <div v-if="isLoading" class="rounded-xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">
      불러오는 중…
    </div>
    <div
      v-else-if="isError"
      class="rounded-xl bg-red-50 p-8 text-center text-red-700 ring-1 ring-red-200"
    >
      {{ error?.message ?? '데이터를 불러오지 못했습니다.' }}
    </div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <ShipCard v-for="ship in filtered" :key="ship.id" :ship="ship" @select="openShip" />
    </div>
  </section>
</template>
