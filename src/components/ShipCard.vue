<script setup lang="ts">
import type { Ship } from '@/types/ship'
import { SHIP_TYPE_LABEL } from '@/types/ship'
import ProgressBar from './ProgressBar.vue'

defineProps<{ ship: Ship }>()
const emit = defineEmits<{ select: [id: string] }>()
</script>

<template>
  <article
    class="group cursor-pointer rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    @click="emit('select', ship.id)"
  >
    <header class="flex items-start justify-between mb-3">
      <div>
        <h3 class="text-base font-semibold text-slate-800 group-hover:text-brand-600">
          {{ ship.name }}
        </h3>
        <p class="text-xs text-slate-500 tabular-nums">{{ ship.id }}</p>
      </div>
      <span
        class="rounded-full px-2.5 py-0.5 text-xs font-medium"
        :class="
          ship.delayedDays > 0
            ? 'bg-red-50 text-red-700 ring-1 ring-red-200'
            : 'bg-slate-50 text-slate-700 ring-1 ring-slate-200'
        "
      >
        {{ SHIP_TYPE_LABEL[ship.shipType] }}
      </span>
    </header>

    <ProgressBar :value="ship.progress" :delayed="ship.delayedDays > 0" />

    <footer v-if="ship.delayedDays > 0" class="mt-3 text-xs text-red-600 font-medium">
      ⚠️ {{ ship.delayedDays }}일 지연
    </footer>
    <footer v-else class="mt-3 text-xs text-emerald-600">
      ✓ 일정대로 진행 중
    </footer>
  </article>
</template>
