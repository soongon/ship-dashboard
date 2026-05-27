<script setup lang="ts">
const keyword = defineModel<string>({ default: '' })
</script>

<template>
  <div class="relative w-full">
    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
    <input
      v-model="keyword"
      type="text"
      placeholder="호선 번호 또는 선박명 검색"
      class="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm shadow-sm transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
    />
  </div>
</template>
