<script setup>
import { computed, onMounted } from 'vue'
import CarouselBanner from '@/components/CarouselBanner.vue'
import ProductCard from '@/components/ProductCard.vue'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()

const products = computed(() => productStore.products)
const loading = computed(() => productStore.loading)
const error = computed(() => productStore.error)

onMounted(async () => {
  if (!productStore.products.length && !productStore.loading) {
    await productStore.fetchProducts()
  }
})
</script>

<template>
  <main class="container mx-auto px-4 py-6">
    <CarouselBanner />
    <section class="mt-8">
      <h2 class="text-2xl font-bold mb-4">Our Products</h2>

      <div v-if="loading" class="py-8 text-center">
        <span class="loading loading-spinner loading-lg" />
        <p class="mt-4 text-base-content/70">Loading products...</p>
      </div>

      <div v-else-if="error" class="py-8 text-center text-error">
        <p class="font-semibold">Failed to load products.</p>
        <p class="mt-2 text-sm opacity-80">{{ error }}</p>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>
  </main>
</template>

