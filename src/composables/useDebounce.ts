import { ref, watch } from 'vue'
import type { Ref } from 'vue'

// Same logic as React useDebounce, but uses Vue's ref + watch
// instead of useState + useEffect
export function useDebounce<T>(value: Ref<T>, delay = 400): Ref<T> {
  const debounced = ref<T>(value.value) as Ref<T>

  watch(value, (newVal) => {
    const timer = setTimeout(() => {
      debounced.value = newVal
    }, delay)
    // watch's return value is a cleanup function — same as useEffect's return
    return () => clearTimeout(timer)
  })

  return debounced
}
