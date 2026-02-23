<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('AboutView mounted')
})

onUnmounted(() => {
  console.log('AboutView unmounted')
})
</script>

<template>
  <main class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-4">About</h1>
    <p class="prose max-w-none">
      <strong>Your name:</strong> ITI Student<br />
      <strong>Course:</strong> Front-End (Vue.js)<br />
      <strong>Institution:</strong> ITI
    </p>
    <p class="mt-6 text-base-content/80">
      This store is a multi-page SPA built with Vue 3, Vue Router, Pinia, and DaisyUI.
      Products are loaded from a json-server API into a Pinia product store, and the cart
      state is managed in a dedicated cart store with persistence via localStorage.
      Navigation is handled entirely on the client — no full page reloads.
    </p>
  </main>
</template>
