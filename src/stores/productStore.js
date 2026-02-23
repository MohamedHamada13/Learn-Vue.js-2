import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useApi } from '@/composables/useApi'

const PRODUCTS_API_URL = 'http://localhost:3000/products'

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  const api = useApi(PRODUCTS_API_URL)

  async function fetchProducts() {
    loading.value = true
    error.value = null

    try {
      const result = await api.getAll()
      products.value = Array.isArray(result) ? result : []
    } catch (err) {
      error.value = err instanceof Error ? err.message : String(err)
    } finally {
      loading.value = false
    }
  }

  function getProductById(id) {
    const numericId = typeof id === 'string' ? Number(id) : id
    return products.value.find((p) => p.id === numericId) || null
  }

  async function decreaseStock(productId) {
    const index = products.value.findIndex((p) => p.id === productId)
    if (index === -1) return

    const current = products.value[index]
    if (!current || current.stock <= 0) return

    const updated = {
      ...current,
      stock: current.stock - 1,
    }

    products.value.splice(index, 1, updated)

    try {
      await api.update(productId, updated)
    } catch (err) {
      error.value = err instanceof Error ? err.message : String(err)
      products.value.splice(index, 1, current)
    }
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
    getProductById,
    decreaseStock,
  }
})

