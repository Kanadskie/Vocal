<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { scrollToHash, scrollToTop } from '@/utils/smoothScroll'

const router = useRouter()
const route = useRoute()
const menuOpen = ref(false)

const isHomePage = computed(() => route.path === '/')

const menuItems = [
  { href: '#about', label: 'Обо мне' },
  { href: '#programs', label: 'Программы' },
  { href: '#video', label: 'Видео' },
  { href: '#photo', label: 'Фото' },
  { href: '#testimonials', label: 'Отзывы' },
  { href: '#contact', label: 'Контакты' },
]

const handleMenuClick = (event) => {
  const href = event.currentTarget.getAttribute('data-href')

  if (isHomePage.value && href) {
    event.preventDefault()
    scrollToHash(href)
  } else if (href) {
    event.preventDefault()
    router.push(`/${href}`)
  }
  menuOpen.value = false
}

const handleLogoClick = () => {
  if (route.path !== '/') {
    router.push('/')
  } else {
    scrollToTop()
  }
  menuOpen.value = false
}

const handleBookingClick = () => {
  if (isHomePage.value) {
    scrollToHash('#contact')
  } else if (route.path !== '/booking') {
    router.push('/booking')
  }
  menuOpen.value = false
}

const handleRouteClick = (path) => {
  router.push(path)
  menuOpen.value = false
}

onMounted(() => {
  if (isHomePage.value && window.location.hash) {
    setTimeout(() => {
      scrollToHash(window.location.hash)
    }, 100)
  }
})
</script>

<template>
  <nav class="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800/50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="flex items-center justify-between py-3">
        <!-- Логотип -->
        <button
          @click="handleLogoClick"
          class="cursor-pointer flex items-center text-2xl font-light tracking-tight hover:opacity-80 transition-opacity"
        >
          <span class="text-pink-400">Vocal</span>
          <i class="pi pi-microphone text-purple-400" style="font-size: 2rem"></i>
          <span class="text-white">Studio</span>
        </button>

        <!-- Кнопка мобильного меню -->
        <button
          type="button"
          class="rounded-full border border-pink-400 px-4 py-2 text-sm font-semibold text-pink-400 transition hover:bg-pink-400/10 lg:hidden"
          @click="menuOpen = !menuOpen"
          aria-label="Переключить меню"
          :aria-expanded="menuOpen"
        >
          {{ menuOpen ? 'Закрыть' : 'Меню' }}
        </button>

        <!-- Десктопное меню -->
        <div class="hidden items-center gap-8 text-lg font-medium lg:flex">
          <button
            v-for="item in menuItems"
            :key="item.href"
            class="text-gray-300 transition hover:text-pink-400 cursor-pointer"
            :class="{ 'opacity-60': !isHomePage }"
            @click="handleMenuClick"
            :data-href="item.href"
            :title="!isHomePage ? 'Нажмите чтобы перейти на главную страницу' : ''"
          >
            {{ item.label }}
          </button>
        </div>

        <!-- Кнопка CTA для десктопа -->
        <button
          class="cursor-pointer hidden rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-2 text-lg font-semibold text-white shadow-lg transition hover:shadow-pink-500/25 lg:inline-block"
          :class="{ 'opacity-60': route.path === '/booking' }"
          @click="handleBookingClick"
          :title="
            route.path === '/booking'
              ? 'Вы уже находитесь на странице записи'
              : isHomePage
              ? 'Перейти к контактам'
              : 'Перейти к записи'
          "
        >
          {{ route.path === '/booking' ? 'Запись' : 'Записаться' }}
        </button>
      </div>

      <!-- Мобильное меню -->
      <div
        v-if="menuOpen"
        class="lg:hidden absolute left-0 right-0 top-full bg-black/95 backdrop-blur-xl border-t border-gray-700 shadow-2xl"
      >
        <div class="p-4 space-y-3">
          <button
            v-for="item in menuItems"
            :key="item.href"
            class="block w-full py-3 text-lg text-center transition"
            :class="isHomePage ? 'text-gray-300 hover:text-pink-400' : 'text-gray-500'"
            @click="handleMenuClick"
            :data-href="item.href"
          >
            {{ item.label }}
          </button>

          <!-- Информация для пользователя -->
          <div v-if="!isHomePage" class="p-3 bg-gray-800/50 rounded-lg">
            <p class="text-xs text-gray-400 text-center">
              Нажмите на раздел чтобы перейти на главную страницу
            </p>
          </div>

          <!-- Кнопка CTA для мобильного меню -->
          <button
            class="block w-full py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold text-center shadow-lg transition"
            :class="{ 'opacity-60': route.path === '/booking' }"
            @click="handleBookingClick"
          >
            {{
              route.path === '/booking'
                ? 'Страница записи'
                : isHomePage
                ? 'Записаться'
                : 'Записаться на урок'
            }}
          </button>

          <!-- Кнопка возврата на главную -->
          <button
            v-if="!isHomePage"
            @click="handleRouteClick('/')"
            class="block w-full py-2 text-gray-400 text-sm text-center hover:text-white transition"
          >
            ← На главную
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Уберите глобальное свойство из scoped стилей */
/* Вместо этого используйте полифилл в JS */
</style>
