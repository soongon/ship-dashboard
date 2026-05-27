<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useShip } from '@/composables/useShips'
import { SHIP_TYPE_LABEL } from '@/types/ship'
import ProgressBar from '@/components/ProgressBar.vue'

const props = defineProps<{ id: string }>()
const router = useRouter()

const { data: ship, isLoading, isError, error } = useShip(props.id)
</script>

<template>
  <section class="space-y-6">
    <button
      class="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200 hover:bg-white"
      @click="router.back()"
    >
      ← 목록으로
    </button>

    <div v-if="isLoading" class="rounded-xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">
      불러오는 중…
    </div>
    <div v-else-if="isError" class="rounded-xl bg-red-50 p-8 text-center text-red-700 ring-1 ring-red-200">
      {{ error?.message }}
    </div>
    <div v-else-if="!ship" class="rounded-xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">
      해당 호선을 찾을 수 없습니다.
    </div>
    <template v-else>
      <header class="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 class="text-xl font-bold text-slate-800">{{ ship.name }}</h2>
            <p class="text-sm text-slate-500 tabular-nums">{{ ship.id }}</p>
          </div>
          <span
            class="rounded-full px-3 py-1 text-xs font-medium"
            :class="
              ship.delayedDays > 0
                ? 'bg-red-50 text-red-700 ring-1 ring-red-200'
                : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
            "
          >
            {{ SHIP_TYPE_LABEL[ship.shipType] }} · {{ ship.delayedDays > 0 ? ship.delayedDays + '일 지연' : '일정대로' }}
          </span>
        </div>
        <div class="mt-4">
          <ProgressBar :value="ship.progress" :delayed="ship.delayedDays > 0" />
        </div>
      </header>

      <section class="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h3 class="mb-4 text-sm font-semibold text-slate-700">블록별 공정 진행</h3>
        <div class="space-y-3">
          <div
            v-for="block in ship.blocks ?? []"
            :key="block.id"
            class="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-100"
          >
            <div class="mb-2 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-700">{{ block.name }}</span>
              <span class="text-xs text-slate-500 tabular-nums">{{ block.id }}</span>
            </div>
            <ProgressBar :value="block.progress" />
          </div>
        </div>
      </section>
    </template>
  </section>
</template>
