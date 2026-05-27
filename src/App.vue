<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-slate-200 bg-white shadow-sm">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div class="flex items-center gap-3">
          <span class="text-2xl">🚢</span>
          <div>
            <h1 class="text-lg font-bold text-slate-800">선박 건조 진행 현황</h1>
            <p class="text-xs text-slate-500">HD한국조선해양 · Ship Build Progress Dashboard</p>
          </div>
        </div>
        <span class="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-brand-200">
          Vue 3 · Pinia · TanStack Query · Tailwind v4
        </span>
      </div>
    </header>

    <main class="mx-auto max-w-7xl px-6 py-6">
      <RouterView />
    </main>

    <footer class="mt-12 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
      © 2026 HD한국조선해양 · Vue.js 실무 교육 실습 프로젝트
    </footer>
  </div>
</template>
