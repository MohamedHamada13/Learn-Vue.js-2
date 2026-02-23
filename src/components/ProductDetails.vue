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

const discountedPrice = computed(() => {
  const p = props.product
  if (!p.discount) return p.price
  return Math.round(p.price * (1 - p.discount / 100) * 100) / 100
})

const outOfStock = computed(() => props.product.stock <= 0)

function buy() {
  if (outOfStock.value) return
  cartStore.addToCart(props.product)
}
</script>

<template>
  <div class="card bg-base-100 shadow-xl">
    <div class="card-body flex flex-col md:flex-row gap-6">
      <figure class="md:w-1/2 shrink-0">
        <img
          :src="product.image"
          :alt="product.name"
          class="rounded-xl w-full object-cover max-h-96"
        />
      </figure>
      <div class="md:w-1/2">
        <div class="flex items-center gap-2 flex-wrap">
          <h1 class="text-3xl font-bold">{{ product.name }}</h1>
          <span v-if="product.badge" class="badge badge-primary">{{ product.badge }}</span>
        </div>
        <p class="mt-4 text-base-content/80">{{ product.description }}</p>
        <div class="mt-4 flex items-baseline gap-2">
          <span v-if="product.discount" class="text-lg line-through opacity-70">${{ product.price }}</span>
          <span class="text-2xl font-bold">${{ discountedPrice }}</span>
          <span v-if="product.discount" class="badge badge-secondary">{{ product.discount }}% off</span>
        </div>
        <p class="mt-2 text-sm">Stock: {{ product.stock }}</p>
        <div class="flex flex-wrap gap-2 mt-4">
          <span
            v-for="tag in product.tags"
            :key="tag"
            class="badge badge-outline"
          >
            {{ tag }}
          </span>
        </div>
        <div class="mt-6">
          <button
            type="button"
            class="btn btn-primary"
            :disabled="outOfStock"
            @click="buy"
          >
            {{ outOfStock ? 'Out of Stock' : 'Buy Now' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

