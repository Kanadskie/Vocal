<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

const showScrollTop = ref(false)
const scrollProgress = ref(0)

// Цвета можно менять в зависимости от вашей темы
const circleBgColor = 'rgba(156, 163, 175, 0.2)' // серый
const circleProgressColor = '#ec4899' // розовый

const buttonClasses = computed(() => ({
  'bg-gradient-to-r from-pink-500 to-purple-600 group-hover:from-pink-600 group-hover:to-purple-700': true,
}))

const textColor = computed(() => ({
  'text-gray-800': true,
}))

const handleScroll = () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const scrolled = (scrollTop / docHeight) * 100

  scrollProgress.value = scrolled
  showScrollTop.value = scrollTop > 400
}

// Универсальная функция плавного скролла
const smoothScrollToTop = () => {
  const startPosition = window.pageYOffset || document.documentElement.scrollTop
  const startTime = performance.now()
  const duration = 600

  const animateScroll = (currentTime) => {
    const elapsedTime = currentTime - startTime
    const progress = Math.min(elapsedTime / duration, 1)

    // Easing функция для плавного эффекта
    const easeInOutCubic = (t) => {
      return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1
    }

    const easeValue = easeInOutCubic(progress)
    window.scrollTo(0, startPosition * (1 - easeValue))

    if (progress < 1) {
      requestAnimationFrame(animateScroll)
    }
  }

  // Проверяем поддержку нативного плавного скролла
  const supportsSmoothScroll = 'scrollBehavior' in document.documentElement.style

  if (supportsSmoothScroll) {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  } else {
    requestAnimationFrame(animateScroll)
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  // Инициализируем при загрузке
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* Анимация появления/исчезновения */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.fade-slide-enter-to,
.fade-slide-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>

<template>
  <Transition name="fade-slide">
    <button
      v-if="showScrollTop"
      @click="smoothScrollToTop"
      class="fixed bottom-44 right-6 z-30 flex flex-col items-center gap-2 group cursor-pointer"
      aria-label="Наверх"
    >
      <!-- Индикатор прогресса -->
      <div class="relative w-14 h-14 sm:w-16 sm:h-16">
        <!-- Круг прогресса -->
        <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
          <!-- Фон круга -->
          <path
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            :stroke="circleBgColor"
            stroke-width="3"
          />
          <!-- Прогресс -->
          <path
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            :stroke="circleProgressColor"
            stroke-width="3"
            :stroke-dasharray="`${scrollProgress}, 100`"
            stroke-linecap="round"
          />
        </svg>

        <!-- Кнопка внутри -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div
            class="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg group-hover:shadow-xl"
            :class="buttonClasses"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5 sm:w-6 sm:h-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </div>
        </div>
      </div>

      <!-- Текст под кнопкой -->
      <!-- <span
        class="text-xs sm:text-sm bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        :class="textColor"
      >
        Наверх
      </span> -->
    </button>
  </Transition>
</template>
