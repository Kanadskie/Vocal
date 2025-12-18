<script setup>
import { ref } from 'vue'
import teacher from '@/assets/teacher4.jpeg'
import { useRevealAnimation } from '@/composables/useRevealAnimation'

// Создаем рефы для элементов
const titleRef = ref(null)
const contentRef = ref(null)
const badgesRef = ref(null)
const tagsRef = ref(null)
const imageRef = ref(null)
const imageBadge1Ref = ref(null)
const imageBadge2Ref = ref(null)

// Инициализируем рефы для тегов
const tagRefs = ref(
  Array(7)
    .fill()
    .map(() => ref(null))
)

// Правильно используем useRevealAnimation
const titleAnimation = useRevealAnimation({
  elementRef: titleRef,
  direction: 'up',
  distance: 40,
  duration: 1000,
  triggerOnScroll: true,
  delay: 300,
})

const contentAnimation = useRevealAnimation({
  elementRef: contentRef,
  direction: 'up',
  distance: 30,
  duration: 800,
  triggerOnScroll: true,
  delay: 400,
})

const badgesAnimation = useRevealAnimation({
  elementRef: badgesRef,
  direction: 'up',
  distance: 20,
  duration: 800,
  triggerOnScroll: true,
  delay: 500,
})

const imageAnimation = useRevealAnimation({
  elementRef: imageRef,
  direction: 'left',
  distance: 40,
  duration: 1000,
  triggerOnScroll: true,
  delay: 600,
})

const imageBadge1Animation = useRevealAnimation({
  elementRef: imageBadge1Ref,
  direction: 'left',
  distance: 20,
  duration: 700,
  triggerOnScroll: true,
  delay: 700,
})

const imageBadge2Animation = useRevealAnimation({
  elementRef: imageBadge2Ref,
  direction: 'up',
  distance: 20,
  duration: 700,
  triggerOnScroll: true,
  delay: 800,
})

// Создаем анимации для тегов
const tagAnimations = tagRefs.value.map((tagRef, index) =>
  useRevealAnimation({
    elementRef: tagRef,
    direction: 'right',
    distance: 20,
    duration: 600,
    triggerOnScroll: true,
    delay: 900 + index * 50,
  })
)

// Функция для установки ref тега
const setTagRef = (el, index) => {
  if (el && tagRefs.value[index]) {
    tagRefs.value[index].value = el
  }
}

// Функция для получения стилей тега
const getTagStyles = (index) => {
  if (tagAnimations[index]) {
    return tagAnimations[index].animationStyles.value
  }
  return {}
}
</script>

<template>
  <section id="about" class="scroll-mt-20">
    <div class="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div class="max-w-6xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
          <!-- Текстовый контент -->
          <div class="order-2 lg:order-1">
            <h2
              ref="titleRef"
              :style="titleAnimation.animationStyles.value"
              class="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light mb-6 lg:mb-8 text-white leading-tight"
            >
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-bold"
                >О преподавателе</span
              >
            </h2>

            <div
              ref="contentRef"
              :style="contentAnimation.animationStyles.value"
              class="space-y-4 lg:space-y-6"
            >
              <p class="text-sm sm:text-lg lg:text-xl text-gray-300 leading-relaxed">
                Меня зовут <span class="text-pink-400">Ирина</span>, я профессиональный педагог по
                вокалу с <span class="text-pink-400">15-летним стажем</span>. Классическое
                образование, полученное в школе им. Крушельницкой, колледже и Самарской
                консерватории, я сочетаю с постоянным профессиональным ростом: прохожу курсы у
                ведущих педагогов и
                <span class="text-pink-400">применяю знания в своей сценической деятельности</span>.
              </p>

              <p class="text-sm sm:text-lg lg:text-xl text-gray-400 leading-relaxed">
                <span class="text-pink-300">Если ваша цель</span> - раскрыть свой творческий
                потенциал, обучиться ораторскому и сценическому мастерству, научиться владеть своим
                голосом, развить слух и достичь успехов на эстраде, приглашаю Вас на
                <span class="text-pink-300">уроки вокала</span>.
              </p>
            </div>

            <!-- Уникальные бейджи для этой секции -->
            <div
              ref="badgesRef"
              :style="badgesAnimation.animationStyles.value"
              class="mt-8 lg:mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6"
            >
              <div
                class="text-center p-4 bg-white/5 rounded-lg backdrop-blur-sm border border-pink-500/20"
              >
                <div class="text-2xl sm:text-3xl font-bold text-pink-400 mb-1">5</div>
                <div class="text-xs sm:text-sm text-gray-400">Методик преподавания</div>
              </div>
              <div
                class="text-center p-4 bg-white/5 rounded-lg backdrop-blur-sm border border-purple-500/20"
              >
                <div class="text-2xl sm:text-3xl font-bold text-purple-400 mb-1">2+</div>
                <div class="text-xs sm:text-sm text-gray-400">Оборудованных студий</div>
              </div>
              <div
                class="text-center p-4 bg-white/5 rounded-lg backdrop-blur-sm border border-pink-500/20 col-span-2 sm:col-span-1"
              >
                <div class="text-2xl sm:text-3xl font-bold text-pink-400 mb-1">100%</div>
                <div class="text-xs sm:text-sm text-gray-400">Индивидуальный подход</div>
              </div>
            </div>

            <!-- Дополнительные специализации -->
            <div class="mt-6 lg:mt-8 flex flex-wrap gap-3">
              <span
                v-for="(tag, index) in [
                  'Хип-Хоп',
                  'R&B',
                  'Джаз',
                  'Рок',
                  'Русская',
                  'Зарубежная',
                  'Восточная',
                ]"
                :key="index"
                :ref="(el) => setTagRef(el, index)"
                :style="getTagStyles(index)"
                :class="[
                  'px-3 py-1 rounded-full text-sm border cursor-pointer hover:scale-105 transition-transform duration-200',
                  index % 2 === 0
                    ? 'bg-pink-500/20 text-pink-300 border-pink-500/30'
                    : 'bg-purple-500/20 text-purple-300 border-purple-500/30',
                ]"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- Изображение -->
          <div class="order-1 lg:order-2 relative">
            <div
              ref="imageRef"
              :style="imageAnimation.animationStyles.value"
              class="relative group"
            >
              <img
                :src="teacher"
                alt="Преподаватель по вокалу"
                class="cursor-pointer w-full h-auto rounded-2xl lg:rounded-3xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
                width="600"
                height="400"
              />

              <div
                class="absolute -inset-4 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-2xl lg:rounded-3xl blur-xl -z-10 group-hover:blur-2xl transition-all duration-500"
              ></div>

              <!-- Обновленный бейдж -->
              <div
                ref="imageBadge1Ref"
                :style="imageBadge1Animation.animationStyles.value"
                class="absolute -top-4 -right-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg transform group-hover:scale-110 transition-transform duration-300"
              >
                Профессиональный педагог
              </div>

              <!-- Дополнительный бейдж в левом нижнем углу -->
              <div
                ref="imageBadge2Ref"
                :style="imageBadge2Animation.animationStyles.value"
                class="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20 shadow-lg"
              >
                Уроки Онлайн / Офлайн
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
