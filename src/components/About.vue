<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import teacher from '@/assets/teacher4.jpeg'

const sectionRef = ref(null)
const isVisible = ref(false)

const initIntersectionObserver = () => {
  if (!sectionRef.value) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = true
          observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.3,
      rootMargin: '0px 0px -50px 0px',
    }
  )

  observer.observe(sectionRef.value)
  return observer
}

let observer = null

onMounted(() => {
  observer = initIntersectionObserver()
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
  <section ref="sectionRef" id="about" class="scroll-mt-20">
    <div
      :class="[
        'w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
      ]"
    >
      <div class="max-w-6xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
          <!-- Текстовый контент -->
          <div class="order-2 lg:order-1">
            <h2
              class="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light mb-6 lg:mb-8 text-white leading-tight"
            >
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-bold"
                >О преподавателе</span
              >
            </h2>

            <div class="space-y-4 lg:space-y-6">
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
            <div class="mt-8 lg:mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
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
                class="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm border border-pink-500/30 cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                Хип-Хоп
              </span>
              <span
                class="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30 cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                R&B
              </span>
              <span
                class="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm border border-pink-500/30 cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                Джаз
              </span>
              <span
                class="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30 cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                Рок
              </span>
              <span
                class="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm border border-pink-500/30 cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                Русская
              </span>
              <span
                class="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30 cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                Зарубежная
              </span>
              <span
                class="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm border border-pink-500/30 cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                Восточная
              </span>
            </div>
          </div>

          <!-- Изображение -->
          <div class="order-1 lg:order-2 relative">
            <div class="relative group">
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
                class="absolute -top-4 -right-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg transform group-hover:scale-110 transition-transform duration-300"
              >
                Профессиональный педагог
              </div>

              <!-- Дополнительный бейдж в левом нижнем углу -->
              <div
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
