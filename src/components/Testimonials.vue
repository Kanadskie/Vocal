<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const testimonials = [
  {
    name: 'Алина',
    text: 'Я занимаюсь у Ирины уже больше полугода и хочу сказать, что педагог она замечательный! Все подробно объяснит и 155 раз покажет, пока ты не поймешь, как это сделать. Хочу сказать, что за то время что занимаюсь у Ирины, я очень сильно выросла. И это не пустые слова, т.к. в поисках хорошего педагога я мыкалась не один год. И на собственной шкуре (если не сказать горле) поняла что педагогов сейчас очень много, а тех, кто по-настоящему может донести до ученика знания и умения – единицы и Ирочка одна из них. Так что, если вы по-настоящему хотите научиться петь, то ноги в руки и бегом к Ирине!',
    rating: 5,
    duration: '6 месяцев',
  },
  {
    name: 'Ирина',
    text: 'Занимаюсь чуть меньше года, сдвиги есть) Ира-потрясающий преподаватель, особо приятно, что при большом кол-ве учеников, к каждому находит свой подход, помнит об индивидуальных особенностях , тактично указывает на недочеты и ошибки. Ирина часто делится собственным опытом, советами и рекомендациями, на уроках постоянно узнаешь что-то новое и интересное для себя )с этим преподавателем уроки вокала в радость))',
    rating: 5,
    duration: '11 месяцев',
  },
  {
    name: 'Игорь',
    text: 'Ирина прекрасный педагог, нет не просто прекрасный она педагог от бога!!! Занимаюсь у неё около полугода и если взять качество моего "вокала")) на начальном этапе наших занятий и то что есть сейчас, это уже небо и земля. Хотя ещё работать и работать... Если конечно она меня не выгонит))). В общем если вы ещё не занимаетесь у Ирины, то вы попусту тратите время, скорее пишите, звоните, бегите... записывайтесь к ней любым способом и будет вам счастье, уверен вы не пожалеете',
    rating: 5,
    duration: '5 месяцев',
  },
  {
    name: 'Мария',
    text: 'Я занимаюсь с Ириной уже несколько месяцев. И каждого занятия я жду с нетерпением. Она очень талантливый педагог, и так же талантливый исполнитель. Таких профессионалов в нашей стране можно пересчитать по пальцам. Я считаю, она одна из лучших в наше время. Она помогает мне развивать мои вокальные способности. Я никогда не думала, что так смогу))) Спасибо тебе огромное. Я очень рада что встретила тебя)))',
    rating: 5,
    duration: '3 месяца',
  },
  {
    name: 'Павел',
    text: 'Ирина замечательный и опытный Преподаватель, с которым приятно "работать". Я не зря написал Преподаватель с большой буквы, т.к. этот человек не только сам много чего знает и умеет, но и способен эти знания передать ученикам, используя индивидуальный подход. Занятия проходят очень легко, позитивно и непринужденно, но при этом продуктивно',
    rating: 5,
    duration: '7 месяца',
  },
]

const currentIndex = ref(0)
const isAutoPlaying = ref(true)
const autoPlayInterval = ref(null)

const currentTestimonial = computed(() => testimonials[currentIndex.value])

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % testimonials.length
  resetAutoPlay()
}

const prev = () => {
  currentIndex.value = (currentIndex.value - 1 + testimonials.length) % testimonials.length
  resetAutoPlay()
}

const goToSlide = (index) => {
  currentIndex.value = index
  resetAutoPlay()
}

const resetAutoPlay = () => {
  if (autoPlayInterval.value) {
    clearInterval(autoPlayInterval.value)
  }
  if (isAutoPlaying.value) {
    startAutoPlay()
  }
}

const startAutoPlay = () => {
  autoPlayInterval.value = setInterval(() => {
    next()
  }, 5000)
}

const toggleAutoPlay = () => {
  isAutoPlaying.value = !isAutoPlaying.value
  if (isAutoPlaying.value) {
    startAutoPlay()
  } else if (autoPlayInterval.value) {
    clearInterval(autoPlayInterval.value)
  }
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  if (autoPlayInterval.value) {
    clearInterval(autoPlayInterval.value)
  }
})
</script>

<template>
  <section
    id="testimonials"
    class="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 relative overflow-hidden scroll-mt-20"
  >
    <div class="max-w-6xl mx-auto relative z-10">
      <!-- Заголовок -->
      <div class="text-center mb-12 lg:mb-16">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-4 lg:mb-6">
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-bold"
            >Отзывы учеников</span
          >
        </h2>
        <p class="text-sm sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Реальные истории и достижения моих студентов
        </p>
      </div>

      <!-- Основной контент -->
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Навигационные кнопки для мобильных -->
        <div class="hidden md:flex md:justify-between md:items-center md:mb-6">
          <button
            @click="prev"
            class="cursor-pointer p-3 rounded-full bg-gray-900 hover:bg-gray-700 text-white transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Предыдущий отзыв"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div class="flex items-center space-x-2 text-sm text-gray-400">
            <button
              @click="toggleAutoPlay"
              class="p-2 hover:text-pink-500 transition-colors"
              :class="{ 'text-pink-500': isAutoPlaying }"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path v-if="isAutoPlaying" d="M6 4h4v16H6zM14 4h4v16h-4z" />
                <path v-else d="M8 5v14l11-7z" />
              </svg>
            </button>
            <span>{{ currentIndex + 1 }} / {{ testimonials.length }}</span>
          </div>

          <button
            @click="next"
            class="cursor-pointer p-3 rounded-full bg-gray-900 hover:bg-gray-700 text-white transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Следующий отзыв"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        <!-- Карточка отзыва -->
        <div class="lg:col-span-8">
          <div
            class="bg-gray-900 p-6 sm:p-8 lg:p-12 rounded-2xl lg:rounded-3xl border-2 border-pink-500 shadow-2xl transition-all duration-500 ease-out relative"
          >
            <!-- Розовые кавычки через псевдоэлементы -->
            <p
              class="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-6 lg:mb-8 leading-relaxed lg:leading-loose relative"
            >
              <span class="text-3xl lg:text-4xl text-pink-500 absolute -top-2 -left-2">“</span>
              <span class="block pl-6 text-base sm:text-lg lg:text-xl leading-relaxed">{{
                currentTestimonial.text
              }}</span>
              <span class="text-3xl lg:text-4xl text-pink-500 absolute -bottom-4 -right-2">”</span>
            </p>

            <!-- Рейтинг и информация -->
            <div
              class="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0"
            >
              <div>
                <div class="flex text-yellow-400 mb-2">
                  <span v-for="star in 5" :key="star" class="text-xl">★</span>
                </div>
                <p class="text-lg font-semibold text-white">{{ currentTestimonial.name }}</p>
                <p class="text-sm text-gray-400">Занимается: {{ currentTestimonial.duration }}</p>
              </div>

              <!-- Автоплей контрол для десктопа -->
              <div class="hidden lg:flex items-center space-x-4">
                <button
                  @click="toggleAutoPlay"
                  class="cursor-pointer p-2 rounded-lg bg-gray-800 hover:bg-gray-600 transition-colors"
                  :class="{ 'text-pink-400': isAutoPlaying, 'text-gray-400': !isAutoPlaying }"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path v-if="isAutoPlaying" d="M6 4h4v16H6zM14 4h4v16h-4z" />
                    <path v-else d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <span class="text-sm text-gray-400"
                  >{{ currentIndex + 1 }} / {{ testimonials.length }}</span
                >
              </div>
            </div>
          </div>
        </div>

        <!-- Навигация для десктопа -->
        <div class="lg:col-span-4 space-y-6">
          <!-- <button
            @click="prev"
            class="cursor-pointer w-full p-4 rounded-2xl bg-gray-800 hover:bg-gray-700 text-white transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center space-x-3 group"
          >
            <svg
              class="w-6 h-6 transform group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span class="text-lg">Предыдущий</span>
          </button> -->

          <!-- Индикаторы -->
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            <button
              v-for="(testimonial, index) in testimonials"
              :key="index"
              @click="goToSlide(index)"
              :class="[
                'p-4 rounded-xl text-left transition-all duration-300 border-2',
                index === currentIndex
                  ? 'bg-pink-500/10 border-pink-500 shadow-lg'
                  : 'bg-gray-900 border-gray-700 hover:bg-gray-700/50 hover:border-gray-600',
              ]"
            >
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-medium text-white truncate">{{
                  testimonial.name.split(',')[0]
                }}</span>
                <div class="flex text-yellow-400 text-xs">
                  <span>★</span>
                </div>
              </div>
              <p class="text-xs text-gray-400 line-clamp-2">{{ testimonial.text }}</p>
            </button>
          </div>

          <!-- <button
            @click="next"
            class="cursor-pointer w-full p-4 rounded-2xl bg-gray-800 hover:bg-gray-700 text-white transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center space-x-3 group"
          >
            <span class="text-lg">Следующий</span>
            <svg
              class="w-6 h-6 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button> -->
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
