<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-slate-200 bg-white shadow-sm">
      <div class="mx-auto max-w-7xl px-6 py-4 flex items-center gap-3">
        <span class="text-2xl">🚢</span>
        <div>
          <h1 class="text-lg font-bold text-slate-800">선박 건조 진행 현황</h1>
          <p class="text-xs text-slate-500">HD한국조선해양</p>
        </div>
      </div>
    </header>
    <main class="mx-auto max-w-7xl px-6 py-6">
      <RouterView />
    </main>
  </div>
</template>
