<script setup>
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const state = reactive({
  selectedDate: '',
  selectedSlot: '',
  isLoading: false,
  isSent: false,
  error: null,
})

// Генерируем доступные слоты на ближайшие 2 недели
const generateTimeSlots = () => {
  const slots = []
  for (let hour = 10; hour <= 20; hour += 2) {
    if (hour !== 14) {
      // Исключаем обеденное время
      slots.push(`${hour}:00`)
    }
  }
  return slots
}

const availableSlots = generateTimeSlots()

// Вычисляем минимальную дату (завтра)
const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})

// Вычисляем максимальную дату (2 недели вперед)
const maxDate = computed(() => {
  const twoWeeksLater = new Date()
  twoWeeksLater.setDate(twoWeeksLater.getDate() + 14)
  return twoWeeksLater.toISOString().split('T')[0]
})

// Форматируем дату для отображения
const formatDisplayDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

// Проверяем валидность формы
const isValidForm = computed(() => {
  return state.selectedDate && state.selectedSlot
})

// Сбрасываем выбранный слот при изменении даты
const resetSlot = () => {
  state.selectedSlot = ''
}

const bookLesson = async () => {
  if (!isValidForm.value) return

  state.isLoading = true
  state.error = null

  const message = `
🎵 <b>Новая запись на пробный урок!</b>

📅 <b>Дата:</b> ${formatDisplayDate(state.selectedDate)}
⏰ <b>Время:</b> ${state.selectedSlot}

👤 <i>Требует подтверждения преподавателя</i>
🕒 <i>Отправлено: ${new Date().toLocaleString('ru-RU')}</i>
  `.trim()

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${import.meta.env.VITE_TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: import.meta.env.VITE_TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'HTML',
        }),
      }
    )

    if (!response.ok) {
      throw new Error('Ошибка отправки записи')
    }

    state.isSent = true

    // Автосброс через 5 секунд
    setTimeout(() => {
      state.isSent = false
      state.selectedDate = ''
      state.selectedSlot = ''
    }, 5000)
  } catch (err) {
    state.error =
      'Ошибка отправки записи. Пожалуйста, попробуйте еще раз или свяжитесь другим способом.'
    console.error('Booking error:', err)
  } finally {
    state.isLoading = false
  }
}

const closeBooking = () => {
  router.push('/')
}
</script>

<template>
  <section class="w-full min-h-screen py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-black">
    <div class="max-w-2xl mx-auto">
      <!-- Заголовок и кнопка закрытия -->
      <div class="text-center mb-12 lg:mb-16 relative">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-4 lg:mb-6">
          Запись на пробный урок
        </h2>
        <p class="text-sm sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Выберите удобную дату и время для бесплатного занятия
        </p>
      </div>

      <!-- Форма записи -->
      <div
        class="bg-gradient-to-br from-gray-900 to-gray-800 p-6 sm:p-8 lg:p-10 rounded-2xl lg:rounded-3xl border border-gray-700 shadow-2xl"
      >
        <!-- Выбор даты -->
        <div class="mb-8">
          <label class="block text-lg font-medium text-white mb-4"> 📅 Выберите дату </label>
          <div class="relative">
            <input
              v-model="state.selectedDate"
              @change="resetSlot"
              type="date"
              :min="minDate"
              :max="maxDate"
              :disabled="state.isLoading"
              class="w-full px-4 py-3 lg:py-4 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed appearance-none"
            />
            <div
              class="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>
          <p class="text-sm text-gray-400 mt-2">
            Доступные даты: с {{ formatDisplayDate(minDate) }} по {{ formatDisplayDate(maxDate) }}
          </p>
        </div>

        <!-- Выбор времени -->
        <div v-if="state.selectedDate" class="mb-8">
          <label class="block text-lg font-medium text-white mb-4"> ⏰ Выберите время </label>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <button
              v-for="slot in availableSlots"
              :key="slot"
              @click="state.selectedSlot = slot"
              :disabled="state.isLoading"
              :class="[
                'cursor-pointer py-3 px-4 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
                state.selectedSlot === slot
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/25'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white',
              ]"
            >
              {{ slot }}
            </button>
          </div>
        </div>

        <!-- Информация о выборе -->
        <div
          v-if="state.selectedDate && state.selectedSlot"
          class="mb-6 p-4 bg-gray-800/50 rounded-xl border border-gray-600"
        >
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-400">Вы выбрали:</span>
            <span class="text-white font-semibold">
              {{ formatDisplayDate(state.selectedDate) }}, {{ state.selectedSlot }}
            </span>
          </div>
        </div>

        <!-- Кнопки действий -->
        <div class="space-y-4">
          <!-- Основная кнопка отправки -->
          <button
            @click="bookLesson"
            :disabled="!isValidForm || state.isLoading"
            :class="[
              'cursor-pointer w-full py-3 lg:py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:transform-none disabled:hover:scale-100',
              state.isSent
                ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                : state.isLoading
                ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:shadow-lg hover:shadow-pink-500/25',
            ]"
          >
            <span v-if="state.isLoading" class="flex items-center justify-center">
              <svg
                class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Отправка...
            </span>
            <span v-else-if="state.isSent" class="flex items-center justify-center">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
              Запись отправлена!
            </span>
            <span v-else>Записаться на пробный урок</span>
          </button>

          <!-- Кнопка закрытия -->
          <button
            @click="closeBooking"
            class="cursor-pointer w-full py-3 bg-gray-700 text-gray-300 rounded-xl font-medium hover:bg-gray-600 hover:text-white transition-all duration-300"
          >
            Закрыть
          </button>
        </div>

        <!-- Сообщение об ошибке -->
        <div v-if="state.error" class="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
          <p class="text-red-300 text-sm text-center">{{ state.error }}</p>
        </div>

        <!-- Дополнительная информация -->
        <div
          v-if="state.isSent"
          class="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl"
        >
          <p class="text-green-300 text-sm text-center">
            ✅ Запись отправлена! Я свяжусь с вами в течение 2 часов для подтверждения.
          </p>
        </div>
      </div>

      <!-- Дополнительные инструкции -->
      <div class="mt-8 text-center">
        <div
          class="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gray-800/30 rounded-2xl backdrop-blur-sm border border-gray-700/50"
        >
          <div class="flex items-center text-gray-300 text-sm">
            <div class="w-2 h-2 bg-pink-400 rounded-full mr-2"></div>
            Пробный урок
          </div>
          <div class="flex items-center text-gray-300 text-sm">
            <div class="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
            Онлайн или в студии (Москва или Лобня)
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Кастомный стиль для input[type="date"] */
input[type='date']::-webkit-calendar-picker-indicator {
  filter: invert(0.5);
  cursor: pointer;
}

input[type='date']::-webkit-datetime-edit-fields-wrapper {
  color: white;
}

input[type='date']::-webkit-datetime-edit-text {
  color: #9ca3af;
}

input[type='date']::-webkit-datetime-edit-month-field,
input[type='date']::-webkit-datetime-edit-day-field,
input[type='date']::-webkit-datetime-edit-year-field {
  color: white;
}
</style>
