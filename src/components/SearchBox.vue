<script setup lang="ts">
const keyword = defineModel<string>({ default: '' })
</script>

<template>
  <input
    v-model="keyword"
    type="text"
    placeholder="호선 검색"
    class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm"
  />
</template>
