<script setup>
import { ref, onMounted } from 'vue'
import microphone from '@/assets/microphone.jpg'

const isVisible = ref(false)

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 100)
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

    <!-- Контентный блок - исправленное центрирование -->
    <div class="relative z-10 w-full h-full flex items-center justify-center">
      <div
        :class="[
          'flex flex-col items-center justify-center text-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-all duration-1000 ease-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        ]"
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
