<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useShip } from '@/composables/useShips'

const props = defineProps<{ id: string }>()
const router = useRouter()
const { data: ship, isLoading, isError, error } = useShip(props.id)
</script>

<template>
  <section class="space-y-4">
    <button
      class="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200 hover:bg-white"
      @click="router.back()"
    >← 목록으로</button>

    <div v-if="isLoading" class="rounded-xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">
      불러오는 중…
    </div>
    <div v-else-if="isError" class="rounded-xl bg-red-50 p-8 text-center text-red-700 ring-1 ring-red-200">
      {{ error?.message }}
    </div>
    <div v-else-if="!ship" class="rounded-xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">
      해당 호선을 찾을 수 없습니다.
    </div>
    <div v-else class="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 class="text-lg font-bold text-slate-800">{{ ship.name }}</h2>
      <p class="text-xs text-slate-500 tabular-nums">{{ ship.id }} · 진행률 {{ ship.progress }}%</p>
    </div>
  </section>
</template>
