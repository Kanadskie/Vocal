<script setup>
// Используйте путь к файлу вместо компонента
const kanadskieIcon = new URL('@/assets/icons/k-pink.svg', import.meta.url).href
</script>

<template>
  <footer class="w-full bg-gray-900 mt-auto">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <div class="text-gray-500 text-sm text-center md:text-left">
          © {{ new Date().getFullYear() }} Vocal Studio. Все права защищены.
        </div>

        <a href="#" class="flex items-center justify-center" aria-label="Kanadskie Studio">
          <span class="block text-gray-500 text-sm mr-2">Created by: </span>
          <img
            :src="kanadskieIcon"
            alt="Created by Kanadskie"
            width="72"
            height="24"
            class="w-18 h-auto hover:opacity-85 safari-img-fix"
            loading="lazy"
          />
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.safari-img-fix {
  display: block;
  max-width: 100%;
  height: auto;
}

/* Убираем синюю рамку при клике в Safari */
.safari-img-fix:focus {
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
</style>
