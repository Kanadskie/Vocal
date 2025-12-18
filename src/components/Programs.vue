<script setup>
import { ref } from 'vue'
import { useRevealAnimation } from '@/composables/useRevealAnimation'

// Refs для элементов
const titleRef = ref(null)
const descriptionRef = ref(null)
const switcherRef = ref(null)
const onlineCardRef = ref(null)
const infoBlockRef = ref(null)

// Массив для refs карточек - инициализируем как массив ref'ов
const cardRefs = ref(
  Array(3)
    .fill()
    .map(() => ref(null))
)

// Анимации
const titleAnimation = useRevealAnimation({
  elementRef: titleRef,
  direction: 'up',
  distance: 40,
  duration: 1000,
  triggerOnScroll: true,
  delay: 300,
})

const descriptionAnimation = useRevealAnimation({
  elementRef: descriptionRef,
  direction: 'up',
  distance: 30,
  duration: 800,
  triggerOnScroll: true,
  delay: 400,
})

const switcherAnimation = useRevealAnimation({
  elementRef: switcherRef,
  direction: 'up',
  distance: 30,
  duration: 800,
  triggerOnScroll: true,
  delay: 400,
})

const onlineCardAnimation = useRevealAnimation({
  elementRef: onlineCardRef,
  direction: 'up',
  distance: 30,
  duration: 800,
  triggerOnScroll: true,
  delay: 400,
})

const infoBlockAnimation = useRevealAnimation({
  elementRef: infoBlockRef,
  direction: 'up',
  distance: 30,
  duration: 800,
  triggerOnScroll: true,
  delay: 800,
})

// Создаем анимации для карточек
const cardAnimations = cardRefs.value.map((cardRef, index) =>
  useRevealAnimation({
    elementRef: cardRef,
    direction: 'up',
    distance: 40,
    duration: 800,
    triggerOnScroll: true,
    delay: 600 + index * 100,
  })
)

const cities = {
  moscow: [
    {
      title: 'Разовый урок',
      desc: 'Основы дыхания, постановка голоса, снятие зажимов и работа с интонацией. Идеально для первого знакомства с вокалом.',
      price: '3 000 ₽',
      duration: '60 минут',
      features: [
        'Постановка дыхания',
        'Основы вокальной техники',
        'Работа с ритмом',
        'Простая песня',
      ],
      popular: false,
    },
    {
      title: '8 занятий',
      desc: 'Работа над репертуаром, сценическое мастерство, преодоление волнения и запись демо.',
      price: '21 000 ₽',
      duration: '60 минут',
      features: ['Подбор репертуара', 'Сценическое движение', 'Работа с микрофоном', 'Запись демо'],
      popular: true,
    },
    {
      title: '10 занятий',
      desc: 'Расширение диапазона, сложная вокальная техника, работа над уникальным тембром и стилем.',
      price: '25 000 ₽',
      duration: '60 минут',
      features: ['Расширение диапазона', 'Сложная техника', 'Работа с тембром', 'Стилизация'],
      popular: false,
    },
  ],
  lobnya: [
    {
      title: 'Разовый урок',
      desc: 'Основы дыхания, постановка голоса, снятие зажимов и работа с интонацией. Идеально для первого знакомства с вокалом.',
      price: '1 500 ₽',
      duration: '60 минут',
      features: [
        'Постановка дыхания',
        'Основы вокальной техники',
        'Работа с ритмом',
        'Простая песня',
      ],
      popular: false,
    },
    {
      title: '8 занятий',
      desc: 'Работа над репертуаром, сценическое мастерство, преодоление волнения и запись демо.',
      price: '10 000 ₽',
      duration: '60 минут',
      features: ['Подбор репертуара', 'Сценическое движение', 'Работа с микрофоном', 'Запись демо'],
      popular: true,
    },
    {
      title: '12 занятий',
      desc: 'Расширение диапазона, сложная вокальная техника, работа над уникальным тембром и стилем.',
      price: '12 000 ₽',
      duration: '60 минут',
      features: ['Расширение диапазона', 'Сложная техника', 'Работа с тембром', 'Стилизация'],
      popular: false,
    },
  ],
}

const onlineProgram = {
  title: 'Online урок',
  desc: 'Основы дыхания, постановка голоса, снятие зажимов и работа с интонацией. Идеально для первого знакомства с вокалом.',
  price: '1 300 ₽',
  duration: '60 минут',
  features: ['Постановка дыхания', 'Основы вокальной техники', 'Работа с ритмом', 'Простая песня'],
  popular: false,
}

const currentCity = ref('moscow')
const programs = ref(cities[currentCity.value])

const switchCity = (city) => {
  currentCity.value = city
  programs.value = cities[city]
}

// Функция для установки ref карточки
const setCardRef = (el, index) => {
  if (el && cardRefs.value[index]) {
    cardRefs.value[index].value = el
  }
}

// Функция для получения стилей карточки
const getCardStyles = (index) => {
  if (cardAnimations[index]) {
    return cardAnimations[index].animationStyles.value
  }
  return {}
}
</script>

<template>
  <section
    id="programs"
    class="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-black scroll-mt-20 relative"
  >
    <!-- Декоративные элементы -->
    <div
      class="absolute bottom-10 left-4 sm:left-10 w-24 h-24 sm:w-32 sm:h-32 border border-pink-500/30 rounded-full animate-pulse"
    ></div>
    <div
      class="absolute top-10 right-4 sm:right-10 w-16 h-16 sm:w-20 sm:h-20 border border-purple-500/30 rounded-full animate-pulse delay-1000"
    ></div>
    <div
      class="absolute top-1/2 left-1/4 w-12 h-12 border border-pink-400/20 rounded-full animate-pulse delay-500"
    ></div>

    <div class="max-w-6xl mx-auto relative z-20">
      <!-- Заголовок -->
      <div class="text-center mb-12 lg:mb-16">
        <h2
          ref="titleRef"
          :style="titleAnimation.animationStyles.value"
          class="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light text-white mb-4 lg:mb-6"
        >
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-bold"
            >Программы обучения</span
          >
        </h2>
        <p
          ref="descriptionRef"
          :style="descriptionAnimation.animationStyles.value"
          class="text-sm sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          Подберу индивидуальный путь под ваш уровень и цели, каждое занятие - шаг к уверенному и
          красивому пению
        </p>
      </div>

      <!-- Переключатель городов -->
      <div
        ref="switcherRef"
        :style="switcherAnimation.animationStyles.value"
        class="flex justify-center mb-12"
      >
        <div
          class="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-1 border border-gray-700"
        >
          <div
            class="absolute top-1 bottom-1 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 transition-all duration-500 ease-in-out shadow-lg"
            :class="[
              currentCity === 'moscow'
                ? 'left-1 w-[calc(50%-0.25rem)]'
                : 'left-[calc(50%+0.25rem)] w-[calc(50%-0.25rem)]',
            ]"
          ></div>

          <div class="relative flex">
            <button
              @click="switchCity('moscow')"
              :class="[
                'relative px-8 py-3 rounded-xl font-medium text-sm sm:text-base transition-colors duration-300 z-10 cursor-pointer',
                currentCity === 'moscow' ? 'text-white' : 'text-gray-400 hover:text-white',
              ]"
            >
              г. Москва
            </button>
            <button
              @click="switchCity('lobnya')"
              :class="[
                'relative px-8 py-3 rounded-xl font-medium text-sm sm:text-base transition-colors duration-300 z-10 cursor-pointer',
                currentCity === 'lobnya' ? 'text-white' : 'text-gray-400 hover:text-white',
              ]"
            >
              г. Лобня
            </button>
          </div>
        </div>
      </div>

      <!-- Карточки программ -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-12">
        <div
          v-for="(program, index) in programs"
          :key="index"
          :ref="(el) => setCardRef(el, index)"
          :style="getCardStyles(index)"
          :class="[
            'relative bg-gradient-to-b from-gray-900 to-gray-800 p-6 sm:p-8 rounded-2xl lg:rounded-3xl border-2 transition-all duration-500 ease-out hover:transform-gpu',
            program.popular
              ? 'border-pink-500 shadow-2xl shadow-pink-500/20 hover:scale-105'
              : 'border-gray-700 hover:border-pink-400/50 hover:scale-102',
          ]"
        >
          <!-- Популярный бейдж -->
          <div
            v-if="program.popular"
            class="absolute text-center -top-3 left-1/2 transform -translate-x-1/2 w-2/3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg"
          >
            Самый популярный
          </div>

          <!-- Заголовок и описание -->
          <div class="text-center mb-6">
            <h3 class="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3">
              {{ program.title }}
            </h3>
            <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
              {{ program.desc }}
            </p>
          </div>

          <!-- Особенности -->
          <div class="mb-6">
            <div class="space-y-3">
              <div
                v-for="(feature, featureIndex) in program.features"
                :key="featureIndex"
                class="flex items-center text-sm sm:text-base text-gray-300"
              >
                <div class="w-2 h-2 bg-pink-400 rounded-full mr-3 shrink-0"></div>
                {{ feature }}
              </div>
            </div>
          </div>

          <!-- Цена и длительность -->
          <div class="text-center space-y-3">
            <div class="text-2xl sm:text-3xl font-bold text-pink-400">
              {{ program.price }}
            </div>
            <div class="text-gray-400 text-sm">{{ program.duration }} / занятие</div>
          </div>

          <!-- Кнопка -->
          <button
            v-anchor-scroll="'#contact'"
            :class="[
              'w-full mt-6 py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95',
              program.popular
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg hover:shadow-xl cursor-pointer'
                : 'bg-white/10 text-white backdrop-blur-sm border border-white/20 hover:bg-white/20 cursor-pointer',
            ]"
          >
            {{ program.popular ? 'Начать обучение' : 'Узнать подробнее' }}
          </button>
        </div>
      </div>

      <!-- Разделитель -->
      <div class="relative my-12 lg:my-16">
        <div class="absolute inset-0 flex items-center">
          <div class="w-full border-t border-gray-700/50"></div>
        </div>
        <div class="relative flex justify-center">
          <span class="px-4 bg-black text-purple-300 text-lg sm:text-xl lg:text-2xl"
            >Также доступно</span
          >
        </div>
      </div>

      <!-- Онлайн карточка -->
      <div class="flex justify-center">
        <div
          ref="onlineCardRef"
          :style="onlineCardAnimation.animationStyles.value"
          class="relative bg-gray-900 p-6 sm:p-8 rounded-2xl lg:rounded-3xl border-2 border-blue-500/50 w-full max-w-lg transition-all duration-500 ease-out hover:transform-gpu hover:scale-102 hover:border-blue-400/70"
        >
          <!-- Онлайн бейдж -->
          <div
            class="absolute -top-3 text-center w-2/3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg"
          >
            Онлайн формат
          </div>

          <!-- Заголовок и описание -->
          <div class="text-center mb-6">
            <h3 class="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3">
              {{ onlineProgram.title }}
            </h3>
            <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
              {{ onlineProgram.desc }}
            </p>
          </div>

          <!-- Особенности -->
          <div class="mb-6">
            <div class="space-y-3">
              <div
                v-for="(feature, featureIndex) in onlineProgram.features"
                :key="featureIndex"
                class="flex items-center text-sm sm:text-base text-gray-300"
              >
                <div class="w-2 h-2 bg-blue-400 rounded-full mr-3 shrink-0"></div>
                {{ feature }}
              </div>
            </div>
          </div>

          <!-- Цена и длительность -->
          <div class="text-center space-y-3">
            <div class="text-2xl sm:text-3xl font-bold text-blue-400">
              {{ onlineProgram.price }}
            </div>
            <div class="text-gray-400 text-sm">{{ onlineProgram.duration }} / занятие</div>
          </div>

          <!-- Кнопка -->
          <button
            v-anchor-scroll="'#contact'"
            class="w-full mt-6 py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl cursor-pointer"
          >
            Записаться
          </button>
        </div>
      </div>

      <!-- Инфо блок -->
      <div
        ref="infoBlockRef"
        :style="infoBlockAnimation.animationStyles.value"
        class="text-center mt-12 lg:mt-16"
      >
        <div
          class="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8 p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10"
        >
          <div class="flex items-center text-gray-300">
            <div class="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse"></div>
            Бесплатная консультация
          </div>
          <div class="flex items-center text-gray-300">
            <div class="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
            Пробный урок
          </div>
          <div class="flex items-center text-gray-300">
            <div class="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
            Гибкое расписание
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
