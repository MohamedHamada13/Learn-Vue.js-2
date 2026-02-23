<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cartStore'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()

const outOfStock = computed(() => props.product.stock <= 0)

function addToCart() {
  if (outOfStock.value) return
  cartStore.addToCart(props.product)
}
</script>

<template>
  <div class="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
    <figure class="px-4 pt-4">
      <img :src="product.image" :alt="product.name" class="rounded-xl h-48 object-cover w-full" />
    </figure>
    <div class="card-body p-4">
      <div class="flex items-start justify-between gap-2">
        <h3 class="card-title text-lg">{{ product.name }}</h3>
        <span v-if="product.badge" class="badge badge-primary badge-sm">{{ product.badge }}</span>
      </div>
      <p class="text-lg font-semibold">${{ product.price }}</p>
      <p class="text-sm text-base-content/70">Stock: {{ product.stock }}</p>
      <div class="card-actions justify-between items-center mt-2">
        <RouterLink :to="`/product/${product.id}`" class="btn btn-ghost btn-sm">
          View
        </RouterLink>
        <button
          type="button"
          class="btn btn-primary btn-sm"
          :disabled="outOfStock"
          @click="addToCart"
        >
          {{ outOfStock ? 'Out of Stock' : 'Add to Cart' }}
        </button>
      </div>
    </div>
  </div>
</template>

