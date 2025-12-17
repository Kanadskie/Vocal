<script setup>
import { ref, reactive, computed, watch } from 'vue'

const form = reactive({
  name: '',
  contact: '',
  goal: '',
  message: '',
})

const validation = reactive({
  name: { isValid: true, message: '' },
  contact: { isValid: true, message: '' },
  goal: { isValid: true, message: '' },
  message: { isValid: true, message: '' },
})

const state = reactive({
  isSent: false,
  isLoading: false,
  error: null,
  submitted: false,
})

const activeGoal = ref(null)
const formSteps = ref(0)

const goals = [
  { id: 1, text: 'Начать с нуля', icon: '🎵', color: 'from-pink-500 to-pink-600' },
  { id: 2, text: 'Подготовка к выступлению', icon: '🎤', color: 'from-purple-500 to-purple-600' },
  { id: 3, text: 'Улучшить технику', icon: '⚡', color: 'from-blue-500 to-blue-600' },
  { id: 4, text: 'Расширить диапазон', icon: '🎯', color: 'from-green-500 to-green-600' },
  { id: 5, text: 'Петь для себя', icon: '❤️', color: 'from-yellow-500 to-yellow-600' },
  { id: 6, text: 'Другое', icon: '✨', color: 'from-gray-500 to-gray-600' },
]

// Валидация
const validateName = () => {
  if (!form.name.trim()) {
    validation.name = { isValid: false, message: 'Введите ваше имя' }
    return false
  }
  if (form.name.trim().length < 2) {
    validation.name = { isValid: false, message: 'Имя должно быть не менее 2 символов' }
    return false
  }
  validation.name = { isValid: true, message: '' }
  return true
}

const validateContact = () => {
  if (!form.contact.trim()) {
    validation.contact = { isValid: false, message: 'Введите контактные данные' }
    return false
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const telegramRegex = /^@[\w]{5,32}$/

  if (!emailRegex.test(form.contact) && !telegramRegex.test(form.contact)) {
    validation.contact = {
      isValid: false,
      message: 'Введите email (example@mail.com) или Telegram (@username)',
    }
    return false
  }

  validation.contact = { isValid: true, message: '' }
  return true
}

const validateGoal = () => {
  if (!form.goal.trim()) {
    validation.goal = { isValid: false, message: 'Выберите цель занятий' }
    return false
  }
  validation.goal = { isValid: true, message: '' }
  return true
}

const validateMessage = () => {
  if (form.message.length > 500) {
    validation.message = { isValid: false, message: 'Сообщение не должно превышать 500 символов' }
    return false
  }
  validation.message = { isValid: true, message: '' }
  return true
}

const isValidForm = computed(() => {
  return validateName() && validateContact() && validateGoal()
})

// Автоматическая валидация при изменении
watch(
  () => form.name,
  () => state.submitted && validateName()
)
watch(
  () => form.contact,
  () => state.submitted && validateContact()
)
watch(
  () => form.goal,
  () => state.submitted && validateGoal()
)
watch(
  () => form.message,
  () => validateMessage()
)

const selectGoal = (goal) => {
  form.goal = goal.text
  activeGoal.value = goal.id
}

const resetForm = () => {
  form.name = ''
  form.contact = ''
  form.goal = ''
  form.message = ''
  activeGoal.value = null
  formSteps.value = 0
  state.error = null
  state.submitted = false

  // Сброс валидации
  Object.keys(validation).forEach((key) => {
    validation[key] = { isValid: true, message: '' }
  })
}

const handleSubmit = async (e) => {
  e.preventDefault()
  state.submitted = true

  if (!validateName() || !validateContact() || !validateGoal()) {
    return
  }

  state.isLoading = true
  state.error = null

  const message = `
🎵 <b>НОВАЯ ЗАЯВКА НА ПРОБНЫЙ УРОК!</b>

👤 <b>Имя:</b> ${form.name.trim()}
📞 <b>Контакт:</b> ${form.contact.trim()}
🎯 <b>Цель:</b> ${form.goal}
💬 <b>Сообщение:</b> ${form.message.trim() || 'Не указано'}

⏰ <i>Отправлено: ${new Date().toLocaleString('ru-RU')}</i>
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
      throw new Error('Ошибка отправки')
    }

    state.isSent = true
    resetForm()

    // Показываем успешную анимацию
    formSteps.value = 3

    // Автосброс статуса отправки
    setTimeout(() => {
      state.isSent = false
      formSteps.value = 0
    }, 5000)
  } catch (err) {
    state.error = 'Ошибка отправки. Пожалуйста, попробуйте еще раз или свяжитесь другим способом.'
    console.error('Submit error:', err)
  } finally {
    state.isLoading = false
  }
}
</script>

<template>
  <section
    id="contact"
    class="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-black scroll-mt-20 relative overflow-hidden"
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

    <!-- Волны декоративные -->
    <!-- <div
      class="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-pink-500/30 to-transparent"
    ></div> -->
    <div
      class="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"
    ></div>

    <div class="max-w-6xl mx-auto relative z-10">
      <!-- Заголовок с анимацией -->
      <div class="text-center mb-12 lg:mb-16">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light text-white mb-4 lg:mb-6">
          Запишитесь на
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-bold"
            >пробный</span
          >
          урок
        </h2>
        <p class="text-sm sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Первый шаг к вашему идеальному голосу. Заполните форму и я свяжусь с вами в течение 24
          часов.
        </p>
      </div>

      <!-- Индикатор шагов (только для визуального эффекта) -->
      <div class="flex justify-center mb-8">
        <div class="flex items-center space-x-4">
          <div
            :class="[
              'w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-300',
              formSteps >= 0
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                : 'bg-gray-800 text-gray-400',
            ]"
          >
            1
          </div>
          <div class="w-12 h-1 bg-gray-700 rounded-full"></div>
          <div
            :class="[
              'w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-300',
              formSteps >= 1
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                : 'bg-gray-800 text-gray-400',
            ]"
          >
            2
          </div>
          <div class="w-12 h-1 bg-gray-700 rounded-full"></div>
          <div
            :class="[
              'w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-300',
              formSteps >= 2
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                : 'bg-gray-800 text-gray-400',
            ]"
          >
            3
          </div>
        </div>
      </div>

      <div class="grid lg:grid-cols-5 gap-8 lg:gap-12">
        <!-- Форма -->
        <div class="lg:col-span-3">
          <form @submit="handleSubmit" @input="formSteps = 1" class="space-y-6">
            <!-- Имя -->
            <div>
              <div class="flex justify-between items-center mb-2">
                <label for="name" class="block text-sm font-medium text-gray-300">
                  Ваше имя *
                </label>
                <span class="text-xs text-gray-500">{{ form.name.length }}/50</span>
              </div>
              <div class="relative">
                <input
                  v-model="form.name"
                  @focus="formSteps = 1"
                  @blur="validateName"
                  id="name"
                  type="text"
                  placeholder="Как к вам обращаться?"
                  required
                  maxlength="50"
                  :disabled="state.isLoading"
                  :class="[
                    'w-full px-4 py-3 lg:py-4 bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 text-white placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed pl-12',
                    validation.name.isValid
                      ? 'border-gray-700 focus:border-pink-500 focus:ring-pink-500/30'
                      : 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
                  ]"
                />
                <div class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <i class="pi pi-user" style="font-size: 1rem"></i>
                </div>
                <div v-if="form.name" class="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <div v-if="validation.name.isValid" class="text-green-400">
                    <i class="pi pi-check-circle" style="font-size: 1rem"></i>
                  </div>
                  <div v-else class="text-red-400">
                    <i class="pi pi-exclamation-circle" style="font-size: 1rem"></i>
                  </div>
                </div>
              </div>
              <div v-if="!validation.name.isValid" class="mt-2 text-red-400 text-sm">
                {{ validation.name.message }}
              </div>
            </div>

            <!-- Контакт -->
            <div>
              <div class="flex justify-between items-center mb-2">
                <label for="contact" class="block text-sm font-medium text-gray-300">
                  Email или Telegram *
                </label>
                <span class="text-xs text-gray-500">{{ form.contact.length }}/100</span>
              </div>
              <div class="relative">
                <input
                  v-model="form.contact"
                  @focus="formSteps = 1"
                  @blur="validateContact"
                  id="contact"
                  type="text"
                  placeholder="example@email.com или @username"
                  required
                  maxlength="100"
                  :disabled="state.isLoading"
                  :class="[
                    'w-full px-4 py-3 lg:py-4 bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 text-white placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed pl-12',
                    validation.contact.isValid
                      ? 'border-gray-700 focus:border-pink-500 focus:ring-pink-500/30'
                      : 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
                  ]"
                />
                <div class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <i class="pi pi-at" style="font-size: 1rem"></i>
                </div>
                <div
                  v-if="form.contact"
                  class="absolute right-4 top-1/2 transform -translate-y-1/2"
                >
                  <div v-if="validation.contact.isValid" class="text-green-400">
                    <i class="pi pi-check-circle" style="font-size: 1rem"></i>
                  </div>
                  <div v-else class="text-red-400">
                    <i class="pi pi-exclamation-circle" style="font-size: 1rem"></i>
                  </div>
                </div>
              </div>
              <div v-if="!validation.contact.isValid" class="mt-2 text-red-400 text-sm">
                {{ validation.contact.message }}
              </div>
            </div>

            <!-- Цель занятий -->
            <div @click="formSteps = 2">
              <label class="block text-sm font-medium text-gray-300 mb-3"> Цель занятий * </label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <button
                  v-for="goal in goals"
                  :key="goal.id"
                  type="button"
                  @click="selectGoal(goal)"
                  :class="[
                    'p-3 rounded-xl border transition-all duration-300 transform hover:scale-105 cursor-pointer flex flex-col items-center justify-center',
                    activeGoal === goal.id
                      ? `border-transparent bg-gradient-to-br ${goal.color} text-white shadow-lg`
                      : 'border-gray-700 bg-gray-900 text-gray-300 hover:border-pink-500',
                  ]"
                >
                  <div class="text-2xl mb-2">{{ goal.icon }}</div>
                  <div class="text-xs text-center font-medium">{{ goal.text }}</div>
                </button>
              </div>
              <input v-model="form.goal" type="hidden" required />
              <div
                v-if="!validation.goal.isValid && state.submitted"
                class="mt-2 text-red-400 text-sm"
              >
                {{ validation.goal.message }}
              </div>
            </div>

            <!-- Дополнительное сообщение -->
            <div>
              <div class="flex justify-between items-center mb-2">
                <label for="message" class="block text-sm font-medium text-gray-300">
                  Дополнительное сообщение
                </label>
                <span
                  :class="['text-xs', form.message.length > 450 ? 'text-red-400' : 'text-gray-500']"
                >
                  {{ form.message.length }}/500
                </span>
              </div>
              <div class="relative">
                <textarea
                  v-model="form.message"
                  @input="validateMessage"
                  id="message"
                  rows="4"
                  placeholder="Расскажите о ваших пожеланиях, опыте, любимой музыке..."
                  maxlength="500"
                  :disabled="state.isLoading"
                  :class="[
                    'w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed resize-none',
                    validation.message.isValid ? 'border-gray-700' : 'border-red-500',
                  ]"
                ></textarea>
              </div>
              <div v-if="!validation.message.isValid" class="mt-2 text-red-400 text-sm">
                {{ validation.message.message }}
              </div>
            </div>

            <!-- Кнопка отправки -->
            <button
              type="submit"
              :disabled="state.isLoading || !isValidForm"
              :class="[
                'group relative w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:transform-none disabled:hover:scale-100 disabled:cursor-not-allowed overflow-hidden',
                state.isSent
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/25'
                  : state.isLoading
                  ? 'bg-gray-700 text-gray-300'
                  : 'bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white hover:shadow-xl hover:shadow-pink-500/25',
              ]"
            >
              <!-- Анимированный фон кнопки -->
              <div
                class="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              ></div>

              <div class="relative flex items-center justify-center">
                <span v-if="state.isLoading" class="flex items-center">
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
                <span v-else-if="state.isSent" class="flex items-center">
                  <i class="pi pi-check-circle mr-2" style="font-size: 1.2rem"></i>
                  Заявка отправлена!
                </span>
                <span v-else class="flex items-center">
                  <i class="pi pi-send mr-2" style="font-size: 1.2rem"></i>
                  Записаться на урок
                </span>
              </div>
            </button>

            <!-- Сообщение об ошибке -->
            <div
              v-if="state.error"
              class="p-4 bg-red-500/10 border border-red-500/20 rounded-xl animate-pulse"
            >
              <p class="text-red-300 text-sm text-center flex items-center justify-center">
                <i class="pi pi-exclamation-triangle mr-2" style="font-size: 1rem"></i>
                {{ state.error }}
              </p>
            </div>
          </form>
        </div>

        <!-- Информационный блок -->
        <div class="lg:col-span-2 space-y-6 lg:space-y-8">
          <!-- Преимущества -->
          <div class="bg-gray-900 p-6 rounded-2xl border-2 border-pink-500 shadow-xl">
            <div class="flex items-center mb-4">
              <div
                class="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center mr-3"
              >
                <i class="pi pi-star-fill text-white" style="font-size: 1.2rem"></i>
              </div>
              <h3 class="text-lg leading-relaxed text-white">Что вы получите:</h3>
            </div>
            <ul class="space-y-1">
              <li
                v-for="(benefit, index) in [
                  { icon: '🎤', text: 'Проверка голоса', color: 'text-pink-400' },
                  { icon: '🎯', text: 'Индивидуальный план обучения', color: 'text-purple-400' },
                  { icon: '🎧', text: 'Пробный урок', color: 'text-pink-400' },
                  { icon: '🎼', text: 'Персональные рекомендации', color: 'text-purple-400' },
                ]"
                :key="index"
                class="flex items-start group hover:translate-x-1 transition-transform duration-300 p-3"
              >
                <span class="text-2xl mr-3">{{ benefit.icon }}</span>
                <span
                  :class="['text-gray-300 group-hover:text-white transition-colors', benefit.color]"
                >
                  {{ benefit.text }}
                </span>
              </li>
            </ul>
          </div>

          <!-- Контакты -->
          <div class="bg-gray-900 p-6 rounded-2xl border-2 border-pink-500 shadow-xl">
            <div class="flex items-center mb-4">
              <div
                class="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center mr-3"
              >
                <i class="pi pi-comments text-white" style="font-size: 1.2rem"></i>
              </div>
              <h3 class="text-lg leading-relaxed text-white">Свяжитесь напрямую:</h3>
            </div>
            <div class="space-y-1">
              <a
                v-for="(contact, index) in [
                  {
                    icon: 'pi-phone',
                    text: '+7 (985) 140 85 50',
                    color: 'text-pink-400',
                    href: 'tel:+79851408550',
                  },
                  {
                    icon: 'pi-at',
                    text: 'vokallobnya@ya.ru',
                    color: 'text-purple-400',
                    href: 'mailto:vokallobnya@ya.ru',
                  },
                  {
                    icon: 'pi-telegram',
                    text: '@RebeksTrilli86',
                    color: 'text-pink-400',
                    href: 'https://t.me/RebeksTrilli86',
                  },
                  {
                    icon: 'pi-whatsapp',
                    text: 'WhatsApp',
                    color: 'text-purple-400',
                    href: 'https://wa.me/79851408550',
                  },
                ]"
                :key="index"
                :href="contact.href"
                target="_blank"
                :class="[
                  'group flex items-center p-3 rounded-xl bg-gradient-to-r hover:scale-105 transition-all duration-300 transform',
                  contact.color,
                ]"
              >
                <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-3">
                  <i :class="['pi text-white', contact.icon]" style="font-size: 1rem"></i>
                </div>
                <span :class="[contact.color]">{{ contact.text }}</span>
                <div
                  class="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <i class="pi pi-arrow-up-right text-white/70" style="font-size: 0.8rem"></i>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Анимации для элементов формы */
input,
textarea,
select {
  transition: all 0.3s ease;
}

input:focus,
textarea:focus,
select:focus {
  box-shadow: 0 0 0 2px rgba(236, 72, 153, 1);
}

/* Анимация кнопки */
@keyframes gradient-shift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

button:not(:disabled) {
  background-size: 200% auto;
  animation: gradient-shift 3s ease infinite;
}
</style>
