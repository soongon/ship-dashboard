<script setup lang="ts">
import type { Ship } from '@/types/ship'

defineProps<{ ship: Ship }>()
</script>

<template>
  <article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <h3 class="text-base font-semibold text-slate-800">{{ ship.name }}</h3>
    <p class="text-xs text-slate-500 tabular-nums">{{ ship.id }}</p>
    <p class="mt-2 text-sm font-semibold tabular-nums">{{ ship.progress }}%</p>
  </article>
</template>
