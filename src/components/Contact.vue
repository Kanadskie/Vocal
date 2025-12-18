<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useRevealAnimation } from '@/composables/useRevealAnimation'

const form = reactive({
  name: '',
  contact: '',
  goal: '',
  message: '',
})

const validation = reactive({
  name: { isValid: false, message: '', touched: false },
  contact: { isValid: false, message: '', touched: false },
  goal: { isValid: false, message: '', touched: false },
  message: { isValid: true, message: '', touched: false },
})

const state = reactive({
  isSent: false,
  isLoading: false,
  error: null,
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

// Refs для анимаций
const titleRef = ref(null)
const subtitleRef = ref(null)
const stepsRef = ref(null)
const formRef = ref(null)
const benefitsRef = ref(null)
const contactsRef = ref(null)

// Инициализируем массив рефов для целей
const goalRefs = ref([])

// Анимации
const titleAnimation = useRevealAnimation({
  elementRef: titleRef,
  direction: 'up',
  distance: 40,
  duration: 1000,
  triggerOnScroll: true,
  delay: 300,
})

const subtitleAnimation = useRevealAnimation({
  elementRef: subtitleRef,
  direction: 'up',
  distance: 30,
  duration: 800,
  triggerOnScroll: true,
  delay: 400,
})

const stepsAnimation = useRevealAnimation({
  elementRef: stepsRef,
  direction: 'up',
  distance: 20,
  duration: 700,
  triggerOnScroll: true,
  delay: 500,
})

const formAnimation = useRevealAnimation({
  elementRef: formRef,
  direction: 'up',
  distance: 40,
  duration: 1000,
  triggerOnScroll: true,
  delay: 600,
})

const benefitsAnimation = useRevealAnimation({
  elementRef: benefitsRef,
  direction: 'up',
  distance: 30,
  duration: 800,
  triggerOnScroll: true,
  delay: 700,
})

const contactsAnimation = useRevealAnimation({
  elementRef: contactsRef,
  direction: 'up',
  distance: 30,
  duration: 800,
  triggerOnScroll: true,
  delay: 800,
})

// Создаем анимации для целей
const goalAnimations = goals.map((_, index) => {
  const goalRef = ref(null)
  goalRefs.value[index] = goalRef

  return useRevealAnimation({
    elementRef: goalRef,
    direction: 'up',
    distance: 20,
    duration: 700,
    triggerOnScroll: true,
    delay: 900 + index * 50,
  })
})

// Функция для установки ref цели
const setGoalRef = (el, index) => {
  if (el && goalRefs.value[index]) {
    goalRefs.value[index].value = el
  }
}

// Функция для получения стилей цели
const getGoalStyles = (index) => {
  if (goalAnimations[index]) {
    return goalAnimations[index].animationStyles.value
  }
  return {}
}

// Валидационные функции
const validateName = () => {
  const trimmedName = form.name.trim()

  if (!trimmedName) {
    return { isValid: false, message: 'Введите ваше имя' }
  }
  if (trimmedName.length < 2) {
    return { isValid: false, message: 'Имя должно быть не менее 2 символов' }
  }
  return { isValid: true, message: '' }
}

const validateContact = () => {
  const contact = form.contact.trim()

  if (!contact) {
    return { isValid: false, message: 'Введите контактные данные' }
  }

  // Проверка email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  // Проверка Telegram - минимум 3 символа после @ (включая сам @)
  const telegramRegex = /^@[a-zA-Z0-9_]{3,31}$/

  // Проверка телефона
  const phoneRegex = /^[\d\s\-\+\(\)]{7,20}$/

  const isEmail = emailRegex.test(contact)
  const isTelegram = telegramRegex.test(contact)
  const cleanPhone = contact.replace(/\s/g, '')
  const isPhone = phoneRegex.test(cleanPhone) && cleanPhone.length >= 10

  if (!isEmail && !isTelegram && !isPhone) {
    return {
      isValid: false,
      message:
        'Введите email (example@mail.com), Telegram (@username от 3 символов) или номер телефона',
    }
  }

  return { isValid: true, message: '' }
}

const validateGoal = () => {
  if (!form.goal.trim()) {
    return { isValid: false, message: 'Выберите цель занятий' }
  }
  return { isValid: true, message: '' }
}

const validateMessage = () => {
  if (form.message.length > 500) {
    return { isValid: false, message: 'Сообщение не должно превышать 500 символов' }
  }
  return { isValid: true, message: '' }
}

// Обновление шагов формы
const updateFormSteps = () => {
  if (validation.name.isValid && validation.contact.isValid && validation.goal.isValid) {
    formSteps.value = 3
  } else if (validation.name.isValid && validation.contact.isValid) {
    formSteps.value = 2
  } else if (validation.name.isValid) {
    formSteps.value = 1
  } else {
    formSteps.value = 0
  }
}

// Автоматическая валидация при изменении полей
watch(
  () => form.name,
  (newVal) => {
    validation.name.touched = newVal.length > 0
    validation.name = { ...validateName(), touched: newVal.length > 0 }

    // Если имя стало невалидным, сбрасываем контакт и цель
    if (!validation.name.isValid) {
      form.contact = ''
      form.goal = ''
      activeGoal.value = null
      validation.contact = { isValid: false, message: '', touched: false }
      validation.goal = { isValid: false, message: '', touched: false }
    }

    updateFormSteps()
  },
  { immediate: true }
)

watch(
  () => form.contact,
  (newVal) => {
    validation.contact.touched = newVal.length > 0
    validation.contact = { ...validateContact(), touched: newVal.length > 0 }

    // Если контакт стал невалидным, сбрасываем цель
    if (!validation.contact.isValid) {
      form.goal = ''
      activeGoal.value = null
      validation.goal = { isValid: false, message: '', touched: false }
    }

    updateFormSteps()
  },
  { immediate: true }
)

watch(
  () => form.goal,
  () => {
    validation.goal.touched = form.goal.length > 0
    validation.goal = { ...validateGoal(), touched: form.goal.length > 0 }
    updateFormSteps()
  },
  { immediate: true }
)

watch(
  () => form.message,
  () => {
    validation.message.touched = form.message.length > 0
    validation.message = { ...validateMessage(), touched: form.message.length > 0 }
  }
)

// Проверка всей формы при отправке
const validateForm = () => {
  // Отмечаем все поля как touched для отображения ошибок
  validation.name.touched = true
  validation.contact.touched = true
  validation.goal.touched = true

  const nameValidation = validateName()
  const contactValidation = validateContact()
  const goalValidation = validateGoal()

  validation.name = { ...nameValidation, touched: true }
  validation.contact = { ...contactValidation, touched: true }
  validation.goal = { ...goalValidation, touched: true }

  return nameValidation.isValid && contactValidation.isValid && goalValidation.isValid
}

const isValidForm = computed(() => {
  return validation.name.isValid && validation.contact.isValid && validation.goal.isValid
})

const selectGoal = (goal) => {
  // Если кликаем на уже выбранную цель - снимаем выбор
  if (activeGoal.value === goal.id) {
    form.goal = ''
    activeGoal.value = null
    validation.goal = { isValid: false, message: '', touched: true }
  } else {
    form.goal = goal.text
    activeGoal.value = goal.id
    validation.goal = { isValid: true, message: '', touched: true }
  }
  updateFormSteps()
}

const resetForm = () => {
  form.name = ''
  form.contact = ''
  form.goal = ''
  form.message = ''
  activeGoal.value = null
  formSteps.value = 0
  state.error = null

  // Сброс валидации
  Object.keys(validation).forEach((key) => {
    validation[key] = { isValid: false, message: '', touched: false }
  })
  validation.message = { isValid: true, message: '', touched: false }
}

// Форматирование контакта для Telegram
const formatContactForTelegram = (contact) => {
  const trimmedContact = contact.trim()

  const telegramRegex = /^(@?[a-zA-Z0-9_]{3,31})$/

  if (telegramRegex.test(trimmedContact) && !trimmedContact.startsWith('@')) {
    return `@${trimmedContact}`
  }

  return trimmedContact
}

const handleSubmit = async (e) => {
  e.preventDefault()

  // Валидируем всю форму
  if (!validateForm()) {
    return
  }

  state.isLoading = true
  state.error = null

  // Форматируем контакт для отображения
  const formattedContact = formatContactForTelegram(form.contact)

  const message = `
🎵 <b>НОВАЯ ЗАЯВКА НА ПРОБНЫЙ УРОК!</b>

👤 <b>Имя:</b> ${form.name.trim()}
📞 <b>Контакт:</b> ${formattedContact}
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

// Обработчик фокуса
const handleFocus = (field) => {
  validation[field].touched = true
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
    <div
      class="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"
    ></div>

    <div class="max-w-6xl mx-auto relative z-10">
      <!-- Заголовок с анимацией -->
      <div class="text-center mb-12 lg:mb-16">
        <h2
          ref="titleRef"
          :style="titleAnimation.animationStyles.value"
          class="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light text-white mb-4 lg:mb-6"
        >
          Запишитесь на
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-bold"
            >пробный</span
          >
          урок
        </h2>
        <p
          ref="subtitleRef"
          :style="subtitleAnimation.animationStyles.value"
          class="text-sm sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          Первый шаг к вашему идеальному голосу - заполните форму и я свяжусь с вами в течение 24
          часов
        </p>
      </div>

      <!-- Индикатор шагов -->
      <div
        ref="stepsRef"
        :style="stepsAnimation.animationStyles.value"
        class="flex justify-center mb-8"
      >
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
        <div ref="formRef" :style="formAnimation.animationStyles.value" class="lg:col-span-3">
          <form @submit="handleSubmit" class="space-y-6">
            <!-- Имя -->
            <div>
              <div class="flex justify-between items-center mb-2">
                <label for="name" class="block text-sm font-medium text-gray-300">
                  Ваше имя *
                </label>
                <span class="text-xs text-gray-500">{{ form.name.length }}/50</span>
              </div>
              <div class="relative bg-gray-900">
                <input
                  v-model="form.name"
                  @focus="() => handleFocus('name')"
                  id="name"
                  type="text"
                  placeholder="Как к вам обращаться?"
                  required
                  maxlength="50"
                  :disabled="state.isLoading"
                  autocomplete="name"
                  :class="[
                    'w-full px-4 py-3 lg:py-4 bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 text-white placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed pl-12',
                    !validation.name.touched || validation.name.isValid
                      ? 'border-gray-700 focus:border-pink-500 focus:ring-pink-500/30'
                      : 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
                  ]"
                  style="background-color: #111827 !important"
                />
                <div class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <i class="pi pi-user" style="font-size: 1rem"></i>
                </div>
                <div
                  v-if="form.name && validation.name.touched"
                  class="absolute right-4 top-1/2 transform -translate-y-1/2"
                >
                  <div v-if="validation.name.isValid" class="text-green-400">
                    <i class="pi pi-check-circle" style="font-size: 1rem"></i>
                  </div>
                  <div v-else class="text-red-400">
                    <i class="pi pi-exclamation-circle" style="font-size: 1rem"></i>
                  </div>
                </div>
              </div>
              <div
                v-if="validation.name.touched && !validation.name.isValid"
                class="mt-2 text-red-400 text-sm"
              >
                {{ validation.name.message }}
              </div>
            </div>

            <!-- Контакт -->
            <div>
              <div class="flex justify-between items-center mb-2">
                <label for="contact" class="block text-sm font-medium text-gray-300">
                  Email, Telegram или телефон *
                </label>
                <span class="text-xs text-gray-500">{{ form.contact.length }}/100</span>
              </div>
              <div class="relative">
                <input
                  v-model="form.contact"
                  @focus="() => handleFocus('contact')"
                  id="contact"
                  type="text"
                  placeholder="example@email.com, @username или +7 999 123-45-67"
                  required
                  maxlength="100"
                  :disabled="state.isLoading || !validation.name.isValid"
                  autocomplete="email"
                  :class="[
                    'w-full px-4 py-3 lg:py-4 bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 text-white placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed pl-12',
                    !validation.contact.touched || validation.contact.isValid
                      ? 'border-gray-700 focus:border-pink-500 focus:ring-pink-500/30'
                      : 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
                  ]"
                  style="background-color: #111827 !important"
                />
                <div class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <i class="pi pi-at" style="font-size: 1rem"></i>
                </div>
                <div
                  v-if="form.contact && validation.contact.touched"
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
              <div
                v-if="validation.contact.touched && !validation.contact.isValid"
                class="mt-2 text-red-400 text-sm"
              >
                {{ validation.contact.message }}
              </div>
            </div>

            <!-- Цель занятий -->
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-3"> Цель занятий * </label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <button
                  v-for="(goal, index) in goals"
                  :key="goal.id"
                  type="button"
                  :ref="(el) => setGoalRef(el, index)"
                  :style="getGoalStyles(index)"
                  @click="selectGoal(goal)"
                  :disabled="!validation.name.isValid || !validation.contact.isValid"
                  :class="[
                    'p-3 rounded-xl border transition-all duration-300 transform cursor-pointer flex flex-col items-center justify-center',
                    activeGoal === goal.id
                      ? `border-transparent bg-gradient-to-br ${goal.color} text-white shadow-lg scale-105`
                      : 'border-gray-700 bg-gray-900 text-gray-300',
                    !validation.name.isValid || !validation.contact.isValid
                      ? 'opacity-50 cursor-not-allowed hover:border-gray-700 hover:scale-100'
                      : 'hover:border-pink-500 hover:scale-105',
                  ]"
                >
                  <div class="text-2xl mb-2">{{ goal.icon }}</div>
                  <div class="text-xs text-center font-medium">{{ goal.text }}</div>
                </button>
              </div>
              <input v-model="form.goal" type="hidden" required />
              <div
                v-if="validation.goal.touched && !validation.goal.isValid"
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
                  @focus="() => handleFocus('message')"
                  id="message"
                  rows="4"
                  placeholder="Расскажите о ваших пожеланиях, опыте, любимой музыке..."
                  maxlength="500"
                  :disabled="state.isLoading"
                  :class="[
                    'w-full px-4 py-3 bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 text-white placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed resize-none',
                    !validation.message.touched || validation.message.isValid
                      ? 'border-gray-700 focus:ring-pink-500 focus:border-transparent'
                      : 'border-red-500 focus:ring-red-500 focus:border-transparent',
                  ]"
                  style="background-color: #111827 !important"
                ></textarea>
              </div>
              <div
                v-if="validation.message.touched && !validation.message.isValid"
                class="mt-2 text-red-400 text-sm"
              >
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
                  : isValidForm
                  ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white hover:shadow-xl hover:shadow-pink-500/25'
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed',
              ]"
            >
              <div
                v-if="isValidForm && !state.isSent && !state.isLoading"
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
          <div
            ref="benefitsRef"
            :style="benefitsAnimation.animationStyles.value"
            class="bg-gray-900 p-6 rounded-2xl border border-pink-500 shadow-xl"
          >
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
          <div
            ref="contactsRef"
            :style="contactsAnimation.animationStyles.value"
            class="bg-gray-900 p-6 rounded-2xl border border-pink-500 shadow-xl"
          >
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

/* Фикс для автозаполнения */
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
textarea:-webkit-autofill,
textarea:-webkit-autofill:hover,
textarea:-webkit-autofill:focus,
select:-webkit-autofill,
select:-webkit-autofill:hover,
select:-webkit-autofill:focus {
  -webkit-text-fill-color: white !important;
  -webkit-box-shadow: 0 0 0px 1000px #111827 inset !important;
  transition: background-color 5000s ease-in-out 0s;
  caret-color: white;
}

/* Для Firefox */
input:autofill,
input:autofill:hover,
input:autofill:focus,
textarea:autofill,
textarea:autofill:hover,
textarea:autofill:focus,
select:autofill,
select:autofill:hover,
select:autofill:focus {
  background-color: #111827 !important;
  color: white !important;
}
</style>
