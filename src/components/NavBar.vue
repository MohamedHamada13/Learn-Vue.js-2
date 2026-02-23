<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()

const itemCount = computed(() => cartStore.totalItems)
</script>

<template>
  <nav class="navbar bg-base-100 shadow-lg mb-6">
    <div class="container mx-auto px-4">
      <div class="flex-1">
        <RouterLink to="/" class="btn btn-ghost text-xl">Product Store</RouterLink>
      </div>
      <div class="flex-none gap-2">
        <RouterLink to="/" class="btn btn-ghost">Home</RouterLink>
        <RouterLink to="/cart" class="btn btn-ghost gap-2">
          <span>Cart</span>
          <span
            v-if="itemCount > 0"
            class="badge badge-primary badge-sm"
          >
            {{ itemCount }}
          </span>
        </RouterLink>
        <RouterLink to="/about" class="btn btn-ghost">About</RouterLink>
      </div>
    </div>
  </nav>
</template>

