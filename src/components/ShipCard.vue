<script setup lang="ts">
import type { Ship } from '@/types/ship'

defineProps<{ ship: Ship }>()
const emit = defineEmits<{ select: [id: string] }>()
</script>

<template>
  <article
    class="cursor-pointer rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
    @click="emit('select', ship.id)"
  >
    <h3 class="text-base font-semibold text-slate-800">{{ ship.name }}</h3>
    <p class="text-xs text-slate-500 tabular-nums">{{ ship.id }}</p>
    <p class="mt-2 text-sm font-semibold tabular-nums">{{ ship.progress }}%</p>
  </article>
</template>
