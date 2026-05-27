<script setup lang="ts">
import { useRouter } from 'vue-router'

defineProps<{ id: string }>()
const router = useRouter()
</script>

<template>
  <section class="space-y-4">
    <button
      class="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200 hover:bg-white"
      @click="router.back()"
    >← 목록으로</button>
    <div class="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 class="text-lg font-bold text-slate-800">호선 {{ id }}</h2>
      <p class="mt-2 text-sm text-slate-600">상세 정보는 다음 단계에서 TanStack Query로 받아옵니다.</p>
    </div>
  </section>
</template>
