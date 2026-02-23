<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import ProductDetails from '@/components/ProductDetails.vue'
import ProductCard from '@/components/ProductCard.vue'
import { useProductStore } from '@/stores/productStore'

const route = useRoute()
const productStore = useProductStore()

const productId = computed(() => Number(route.params.id))

const product = computed(() => productStore.getProductById(productId.value))

const relatedProducts = computed(() =>
  productStore.products.filter((p) => p.id !== productId.value)
)

onMounted(async () => {
  if (!productStore.products.length && !productStore.loading) {
    await productStore.fetchProducts()
  }
})
</script>

<template>
  <main class="container mx-auto px-4 py-6">
    <template v-if="product">
      <ProductDetails :product="product" />
      <section class="mt-10">
        <h2 class="text-2xl font-bold mb-4">Related Products</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCard
            v-for="p in relatedProducts"
            :key="p.id"
            :product="p"
          />
        </div>
      </section>
    </template>
    <div v-else class="text-center py-12">
      <p class="text-error">Product not found.</p>
      <RouterLink to="/" class="btn btn-primary mt-4">Back to Home</RouterLink>
    </div>
  </main>
</template>

