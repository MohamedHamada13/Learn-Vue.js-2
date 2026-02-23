import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { useProductStore } from '@/stores/productStore'

export const useCartStore = defineStore('cart', () => {
  const items = useLocalStorage('cart', [])

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + (item.qty || 0), 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * (item.qty || 0), 0)
  )

  function addToCart(product) {
    if (!product || product.stock <= 0) {
      return
    }

    const existing = items.value.find((item) => item.id === product.id)
    if (existing) {
      existing.qty += 1
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: 1,
      })
    }

    const productStore = useProductStore()
    productStore.decreaseStock(product.id)
  }

  function removeFromCart(id) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    clearCart,
  }
})

