<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import type { Ship } from '@/types/ship'
import { useFilterStore } from '@/stores/filter'
import ShipCard from '@/components/ShipCard.vue'
import SearchBox from '@/components/SearchBox.vue'

const router = useRouter()
const filterStore = useFilterStore()
const { keyword } = storeToRefs(filterStore)

const ships = ref<Ship[]>([
  { id: 'H2025-001', name: '초대형 컨테이너선 1호', shipType: 'CONTAINER', progress: 62, delayedDays: 0 },
  { id: 'H2025-002', name: 'LNG 운반선 7호', shipType: 'LNG', progress: 38, delayedDays: 5 },
  { id: 'H2025-003', name: 'VLCC 원유운반선 3호', shipType: 'VLCC', progress: 81, delayedDays: 0 },
  { id: 'H2025-004', name: '대형 벌크선 12호', shipType: 'BULK', progress: 24, delayedDays: 12 },
])

const filtered = computed(() =>
  ships.value.filter((s) =>
    keyword.value ? s.name.includes(keyword.value) || s.id.includes(keyword.value) : true,
  ),
)

function openShip(id: string) {
  router.push({ name: 'ship', params: { id } })
}
</script>

<template>
  <section class="space-y-4">
    <SearchBox v-model="keyword" />
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <ShipCard v-for="ship in filtered" :key="ship.id" :ship="ship" @select="openShip" />
    </div>
  </section>
</template>
