<!-- App.vue -->
<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import ScrollToTop from './components/instruments/ScrollToTop.vue'
import { initAnchorScroll, scrollToHash } from './utils/smoothScroll'

const router = useRouter()
const route = useRoute()
const isMenuOpen = ref(false)

// Инициализация обработки якорных ссылок
onMounted(() => {
  initAnchorScroll(router)

  // Обработка якоря при первоначальной загрузке
  if (route.path === '/' && route.hash) {
    setTimeout(() => {
      scrollToHash(route.hash)
    }, 300)
  }
})

// Следим за изменениями маршрута
watch(
  () => route.fullPath,
  (newPath, oldPath) => {
    // Если перешли на главную страницу с якорем
    if (route.path === '/' && route.hash && oldPath !== newPath) {
      setTimeout(() => {
        scrollToHash(route.hash)
      }, 300)
    }

    // Если ушли с главной страницы - скроллим наверх
    if (oldPath === '/' && route.path !== '/') {
      window.scrollTo(0, 0)
    }
  }
)
</script>

<template>
  <div class="min-h-screen bg-black">
    <Header v-model:menu-open="isMenuOpen" />
    <router-view />
    <Footer />
    <ScrollToTop />
  </div>
</template>
