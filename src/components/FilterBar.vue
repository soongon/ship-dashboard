<script setup lang="ts">
import type { ShipType } from '@/types/ship'
import { SHIP_TYPE_LABEL } from '@/types/ship'

const shipType = defineModel<ShipType | 'ALL'>('shipType', { default: 'ALL' })
const minProgress = defineModel<number>('minProgress', { default: 0 })

const types: Array<ShipType | 'ALL'> = ['ALL', 'CONTAINER', 'LNG', 'VLCC', 'BULK']
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <div class="flex flex-wrap gap-1">
      <button
        v-for="t in types"
        :key="t"
        class="rounded-md px-3 py-1.5 text-xs font-medium transition"
        :class="
          shipType === t
            ? 'bg-brand-600 text-white shadow-sm'
            : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
        "
        @click="shipType = t"
      >
        {{ t === 'ALL' ? '전체' : SHIP_TYPE_LABEL[t] }}
      </button>
    </div>
    <div class="flex items-center gap-2 text-xs text-slate-600">
      <label for="minp" class="font-medium">최소 진행률</label>
      <input
        id="minp"
        v-model.number="minProgress"
        type="range"
        min="0"
        max="100"
        step="10"
        class="accent-brand-600"
      />
      <span class="font-semibold tabular-nums w-9">{{ minProgress }}%</span>
    </div>
  </div>
</template>
