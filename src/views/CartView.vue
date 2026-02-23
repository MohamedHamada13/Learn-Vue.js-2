<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()

const items = computed(() => cartStore.items)
const totalPrice = computed(() => cartStore.totalPrice)

function removeItem(id) {
  cartStore.removeFromCart(id)
}

function clearCart() {
  cartStore.clearCart()
}
</script>

<template>
  <main class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">Your Cart</h1>

    <section v-if="items.length === 0" class="text-center py-12">
      <p class="text-lg">Your cart is empty.</p>
      <RouterLink to="/" class="btn btn-primary mt-4">Browse Products</RouterLink>
    </section>

    <section v-else>
      <div class="overflow-x-auto bg-base-100 rounded-box shadow">
        <table class="table">
          <thead>
            <tr>
              <th>Product</th>
              <th class="text-right">Price</th>
              <th class="text-center">Quantity</th>
              <th class="text-right">Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items" :key="item.id">
              <td>
                <div class="flex items-center gap-4">
                  <div class="avatar">
                    <div class="mask mask-squircle w-12 h-12">
                      <img :src="item.image" :alt="item.name" />
                    </div>
                  </div>
                  <div>
                    <div class="font-semibold">{{ item.name }}</div>
                  </div>
                </div>
              </td>
              <td class="text-right">${{ item.price }}</td>
              <td class="text-center">{{ item.qty }}</td>
              <td class="text-right">${{ (item.price * item.qty).toFixed(2) }}</td>
              <td class="text-right">
                <button
                  type="button"
                  class="btn btn-ghost btn-sm text-error"
                  @click="removeItem(item.id)"
                >
                  Remove
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div class="text-xl font-semibold">
          Total: <span class="text-primary">${{ totalPrice.toFixed(2) }}</span>
        </div>
        <div class="flex gap-3">
          <button
            type="button"
            class="btn btn-outline"
            @click="clearCart"
          >
            Clear Cart
          </button>
          <RouterLink to="/" class="btn btn-ghost">
            Continue Shopping
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>

