<script setup lang="ts">
defineProps<{
  value: number
  delayed?: boolean
}>()
</script>

<template>
  <div class="w-full">
    <div class="flex items-center justify-between mb-1 text-xs">
      <span class="font-medium" :class="delayed ? 'text-red-600' : 'text-slate-600'">
        진행률
      </span>
      <span class="font-semibold tabular-nums">{{ value }}%</span>
    </div>
    <div class="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
      <div
        class="h-full rounded-full transition-all duration-500"
        :class="
          delayed
            ? 'bg-gradient-to-r from-red-400 to-red-600'
            : value >= 80
              ? 'bg-gradient-to-r from-emerald-400 to-emerald-600'
              : 'bg-gradient-to-r from-brand-500 to-brand-700'
        "
        :style="{ width: value + '%' }"
      />
    </div>
  </div>
</template>
