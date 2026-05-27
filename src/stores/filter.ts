import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ShipType } from '@/types/ship'

export const useFilterStore = defineStore('filter', () => {
  const keyword = ref('')
  const shipType = ref<ShipType | 'ALL'>('ALL')
  const minProgress = ref(0)

  function reset() {
    keyword.value = ''
    shipType.value = 'ALL'
    minProgress.value = 0
  }

  return { keyword, shipType, minProgress, reset }
})
