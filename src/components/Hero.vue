<script setup>
import { ref, onMounted, computed } from 'vue'
import microphone from '@/assets/microphone.jpg'
import { useRevealAnimation } from '@/composables/useRevealAnimation'

// Основной контент - анимация при загрузке (НЕ при скролле)
const mainContent = useRevealAnimation({
  direction: 'up',
  distance: 40,
  duration: 1000,
  triggerOnScroll: false, // ИЗМЕНИЛ: false для загрузки
  delay: 200,
})

// Статистика - анимация при загрузке с большей задержкой
const stats = useRevealAnimation({
  direction: 'left',
  distance: 30,
  duration: 2000,
  triggerOnScroll: false, // ИЗМЕНИЛ: false для загрузки
  delay: 800,
})

// Для отладки
onMounted(() => {
  console.log('Hero component mounted')
  console.log('Main content ref:', mainContent.elementRef.value)
  console.log('Stats ref:', stats.elementRef.value)

  // Принудительно запускаем анимацию через 1 секунду если не сработало
  setTimeout(() => {
    console.log('Checking animation status:')
    console.log('Main content revealed:', mainContent.isRevealed.value)
    console.log('Stats revealed:', stats.isRevealed.value)

    if (!mainContent.isRevealed.value) {
      console.log('Manually revealing main content')
      mainContent.reveal()
    }
    if (!stats.isRevealed.value) {
      console.log('Manually revealing stats')
      stats.reveal()
    }
  }, 1000)
})
</script>

<template>
  <section id="hero" class="relative w-full overflow-hidden bg-gray-900 pt-16">
    <!-- Фон -->
    <div class="absolute inset-0 z-0">
      <img
        :src="microphone"
        alt="Обучение вокалу"
        class="w-full h-full object-cover"
        loading="eager"
      />
      <div class="absolute inset-0 bg-black/60"></div>
    </div>

    <!-- Контентный блок -->
    <div class="relative z-10 w-full h-full flex items-center justify-center">
      <div
        ref="mainContent.elementRef"
        :style="mainContent.animationStyles.value"
        class="flex flex-col items-center justify-center text-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <!-- Заголовок -->
        <h1
          class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-thin mb-4 sm:mb-6 lg:mb-8 tracking-tight text-white"
        >
          Вокал с
          <span
            class="font-bold bg-gradient-to-r from-pink-400 to-purple-500 text-transparent bg-clip-text block sm:inline"
          >
            нуля
          </span>
        </h1>

        <!-- Описание -->
        <p
          class="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 max-w-2xl sm:max-w-3xl lg:max-w-4xl leading-relaxed mb-0 pb-0"
        >
          Индивидуальные уроки от профессионального педагога.
        </p>
        <p
          class="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-6 sm:mb-8 lg:mb-10 max-w-2xl sm:max-w-3xl lg:max-w-4xl leading-relaxed"
        >
          Научитесь петь красиво и с удовольствием.
        </p>

        <!-- Кнопки -->
        <div class="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center">
          <a href="#contact" v-anchor-scroll class="block w-full sm:w-auto">
            <button
              class="cursor-pointer w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold text-base sm:text-lg hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
            >
              Записаться на пробный урок
            </button>
          </a>

          <a href="#programs" v-anchor-scroll class="block w-full sm:w-auto">
            <button
              class="cursor-pointer w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-medium text-base sm:text-lg border border-white/20 hover:bg-white/20 transform hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Узнать больше
            </button>
          </a>
        </div>

        <!-- Статистика -->
        <div
          class="mt-8 sm:mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 text-white max-w-4xl"
          :style="stats.animationStyles.value"
          ref="stats.elementRef"
        >
          <div class="flex flex-col items-center p-4">
            <div class="text-2xl sm:text-3xl font-bold text-pink-400 mb-2">15+</div>
            <div class="text-sm sm:text-base text-gray-300 text-center">Лет преподавания</div>
          </div>
          <div class="flex flex-col items-center p-4">
            <div class="text-2xl sm:text-3xl font-bold text-purple-400 mb-2">100+</div>
            <div class="text-sm sm:text-base text-gray-300 text-center">Учеников</div>
          </div>
          <div class="flex flex-col items-center p-4">
            <div class="text-2xl sm:text-3xl font-bold text-pink-400 mb-2">95%</div>
            <div class="text-sm sm:text-base text-gray-300 text-center">Довольных клиентов</div>
          </div>
        </div>

        <!-- Скролл индикатор -->
        <div class="mt-6 animate-bounce">
          <div class="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div class="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
