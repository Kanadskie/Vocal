<script setup>
const samples = [
  {
    title: 'Ученица Марина',
    before: '/audio/marina-before.mp3',
    after: '/audio/marina-after.mp3',
    progress: 'Улучшение интонации и расширение диапазона',
    duration: '3 месяца',
  },
  {
    title: 'Ученик Алексей',
    before: '/audio/alex-before.mp3',
    after: '/audio/alex-after.mp3',
    progress: 'Сглаживание переходов между регистрами',
    duration: '4 месяца',
  },
  {
    title: 'Ученица София',
    before: '/audio/sofia-before.mp3',
    after: '/audio/sofia-after.mp3',
    progress: 'Уверенность в верхних нотах и динамике',
    duration: '5 месяцев',
  },
]
</script>

<template>
  <section
    id="results"
    class="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 scroll-mt-20"
  >
    <div class="max-w-6xl mx-auto">
      <!-- Заголовок -->
      <div class="text-center mb-12 lg:mb-16">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-4 lg:mb-6">
          Результаты учеников
        </h2>
        <p class="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Услышьте разницу до и после занятий. Реальные достижения за несколько месяцев работы.
        </p>
      </div>

      <!-- Аудио примеры -->
      <div class="grid gap-8 lg:gap-12">
        <div
          v-for="(sample, index) in samples"
          :key="index"
          class="bg-gradient-to-br from-gray-800 to-gray-900 p-6 sm:p-8 rounded-2xl lg:rounded-3xl border border-gray-700 shadow-2xl hover:shadow-gray-700/20 transition-all duration-500"
        >
          <!-- Заголовок и мета-информация -->
          <div class="text-center mb-6 lg:mb-8">
            <h3 class="text-xl sm:text-2xl font-semibold text-white mb-3">
              {{ sample.title }}
            </h3>
            <div
              class="flex flex-col sm:flex-row justify-center items-center gap-3 text-sm text-gray-400"
            >
              <span class="flex items-center">
                <div class="w-2 h-2 bg-pink-400 rounded-full mr-2"></div>
                {{ sample.duration }} занятий
              </span>
              <span class="flex items-center">
                <div class="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                {{ sample.progress }}
              </span>
            </div>
          </div>

          <!-- Аудио плееры -->
          <div class="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <!-- До -->
            <div class="space-y-4">
              <div class="text-center">
                <div
                  class="inline-flex items-center px-4 py-2 bg-red-500/20 text-red-300 rounded-full text-sm font-medium border border-red-500/30"
                >
                  <div class="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                  До занятий
                </div>
              </div>

              <div
                class="bg-black/50 p-4 sm:p-6 rounded-xl lg:rounded-2xl border border-red-500/20"
              >
                <audio
                  controls
                  :src="sample.before"
                  class="w-full h-12 bg-gray-800 rounded-lg"
                  preload="metadata"
                >
                  <source :src="sample.before" type="audio/mpeg" />
                  Ваш браузер не поддерживает аудио элементы.
                </audio>

                <div class="flex items-center justify-between mt-3 text-xs text-gray-400">
                  <span>Начало пути</span>
                  <span>Базовый уровень</span>
                </div>
              </div>
            </div>

            <!-- После -->
            <div class="space-y-4">
              <div class="text-center">
                <div
                  class="inline-flex items-center px-4 py-2 bg-green-500/20 text-green-300 rounded-full text-sm font-medium border border-green-500/30"
                >
                  <div class="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  После занятий
                </div>
              </div>

              <div
                class="bg-black/50 p-4 sm:p-6 rounded-xl lg:rounded-2xl border border-green-500/20"
              >
                <audio
                  controls
                  :src="sample.after"
                  class="w-full h-12 bg-gray-800 rounded-lg"
                  preload="metadata"
                >
                  <source :src="sample.after" type="audio/mpeg" />
                  Ваш браузер не поддерживает аудио элементы.
                </audio>

                <div class="flex items-center justify-between mt-3 text-xs text-gray-400">
                  <span>Результат обучения</span>
                  <span>Прогресс</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Визуальный индикатор прогресса -->
          <div class="mt-6 lg:mt-8 p-4 bg-black/30 rounded-xl border border-gray-600">
            <div class="flex items-center justify-between text-sm text-gray-300 mb-2">
              <span>Прогресс за {{ sample.duration }}</span>
              <span class="text-green-400 font-semibold"
                >+{{ Math.floor(Math.random() * 30) + 70 }}%</span
              >
            </div>
            <div class="w-full bg-gray-700 rounded-full h-2">
              <div
                class="bg-gradient-to-r from-pink-500 to-green-500 h-2 rounded-full transition-all duration-1000 ease-out"
                :style="{ width: Math.floor(Math.random() * 30) + 70 + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Призыв к действию -->
      <div class="text-center mt-12 lg:mt-16">
        <div
          class="bg-gradient-to-r from-pink-500/10 to-purple-600/10 p-8 rounded-2xl border border-pink-500/20"
        >
          <h3 class="text-xl sm:text-2xl font-semibold text-white mb-4">
            Хотите такие же результаты?
          </h3>
          <p class="text-gray-300 mb-6 max-w-2xl mx-auto">
            Запишитесь на пробный урок и начните свой путь к красивому вокалу
          </p>
          <button
            class="cursor-pointer px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Записаться на пробный урок
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
