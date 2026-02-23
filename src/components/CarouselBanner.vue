<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('CarouselBanner mounted')
})

onUnmounted(() => {
  console.log('CarouselBanner unmounted')
})
</script>

<template>
  <div class="carousel w-full rounded-box bg-base-300">
    <div id="slide1" class="carousel-item relative w-full">
      <img
        src="https://img.daisyui.com/images/stock/photo-1625726411847-8cbb60cc71e6.webp"
        class="w-full object-cover h-64"
        alt="Banner 1"
      />
      <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
        <a href="#slide3" class="btn btn-circle">❮</a>
        <a href="#slide2" class="btn btn-circle">❯</a>
      </div>
    </div>
    <div id="slide2" class="carousel-item relative w-full">
      <img
        src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
        class="w-full object-cover h-64"
        alt="Banner 2"
      />
      <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
        <a href="#slide1" class="btn btn-circle">❮</a>
        <a href="#slide3" class="btn btn-circle">❯</a>
      </div>
    </div>
    <div id="slide3" class="carousel-item relative w-full">
      <img
        src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
        class="w-full object-cover h-64"
        alt="Banner 3"
      />
      <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
        <a href="#slide2" class="btn btn-circle">❮</a>
        <a href="#slide1" class="btn btn-circle">❯</a>
      </div>
    </div>
  </div>
</template>
