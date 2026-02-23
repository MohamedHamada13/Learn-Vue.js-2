import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
  let initialValue = defaultValue

  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(key)
      if (stored != null) {
        initialValue = JSON.parse(stored)
      }
    } catch (err) {
      console.error('Failed to read from localStorage', err)
    }
  }

  const state = ref(initialValue)

  if (typeof window !== 'undefined') {
    watch(
      state,
      (value) => {
        try {
          window.localStorage.setItem(key, JSON.stringify(value))
        } catch (err) {
          console.error('Failed to write to localStorage', err)
        }
      },
      { deep: true }
    )
  }

  return state
}

