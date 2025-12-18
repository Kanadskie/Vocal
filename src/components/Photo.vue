<script setup>
import { ref } from 'vue'
import { useRevealAnimation } from '@/composables/useRevealAnimation'

// Пример импорта изображений
import photo1 from '@/assets/gallery/s1.jpg'
import photo2 from '@/assets/gallery/s2.jpg'
import photo3 from '@/assets/gallery/s3.jpg'
import photo4 from '@/assets/gallery/s4.jpg'
import photo5 from '@/assets/gallery/s5.jpg'
import photo6 from '@/assets/gallery/s6.jpg'
import photo7 from '@/assets/gallery/s7.jpg'
import photo8 from '@/assets/gallery/s8.jpg'
import photo9 from '@/assets/gallery/s9.jpg'
import photo10 from '@/assets/gallery/s10.jpg'

const photos = ref([
  { id: 1, src: photo1, alt: 'Индивидуальный урок вокала' },
  { id: 2, src: photo2, alt: 'Работа над техникой' },
  { id: 3, src: photo3, alt: 'Заслуженная награда' },
  { id: 4, src: photo4, alt: 'Частное выступление' },
  { id: 5, src: photo5, alt: 'Объяснение техники' },
  { id: 6, src: photo6, alt: 'Студийная запись' },
  { id: 7, src: photo7, alt: 'Сольное выступление' },
  { id: 8, src: photo8, alt: 'Лучшая практика' },
  { id: 9, src: photo9, alt: 'Дебют на сцене' },
  { id: 10, src: photo10, alt: 'Выступление на концерте' },
])

const selectedPhoto = ref(null)
const showModal = ref(false)

// Создаем рефы для элементов
const titleRef = ref(null)
const subtitleRef = ref(null)

// Инициализируем массив рефов для фотографий
const photoRefs = ref([])

// Правильно используем useRevealAnimation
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

// Создаем анимации для фотографий
const photoAnimations = photos.value.map((_, index) => {
  // Создаем ref для каждой фотографии
  const photoRef = ref(null)
  photoRefs.value[index] = photoRef

  return useRevealAnimation({
    elementRef: photoRef,
    direction: 'up',
    distance: 30,
    duration: 800,
    triggerOnScroll: true,
    delay: 500 + index * 100,
  })
})

// Функция для установки ref фотографии
const setPhotoRef = (el, index) => {
  if (el && photoRefs.value[index]) {
    photoRefs.value[index].value = el
  }
}

// Функция для получения стилей фотографии
const getPhotoStyles = (index) => {
  if (photoAnimations[index]) {
    return photoAnimations[index].animationStyles.value
  }
  return {}
}

const openModal = (photo) => {
  selectedPhoto.value = photo
  showModal.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  showModal.value = false
  document.body.style.overflow = 'auto'
}
</script>

<template>
  <section
    id="photo"
    class="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-black scroll-mt-20 relative"
  >
    <!-- Декоративные элементы -->
    <div
      class="absolute bottom-10 right-4 sm:right-10 w-24 h-24 sm:w-32 sm:h-32 border border-pink-500/30 rounded-full animate-pulse"
    ></div>
    <div
      class="absolute top-10 left-4 sm:left-10 w-16 h-16 sm:w-20 sm:h-20 border border-purple-500/30 rounded-full animate-pulse delay-1000"
    ></div>
    <div
      class="absolute top-1/2 right-1/4 w-12 h-12 border border-pink-400/20 rounded-full animate-pulse delay-500"
    ></div>

    <div class="max-w-6xl mx-auto">
      <!-- Заголовок -->
      <div class="text-center mb-12 lg:mb-16">
        <h2
          ref="titleRef"
          :style="titleAnimation.animationStyles.value"
          class="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-4 lg:mb-6"
        >
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-bold"
            >Фото</span
          >
        </h2>
        <p
          ref="subtitleRef"
          :style="subtitleAnimation.animationStyles.value"
          class="text-sm sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          Познакомьтесь с процессом и результатами, которых можете достичь
        </p>
      </div>

      <!-- Галерея фото -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        <div
          v-for="(photo, index) in photos"
          :key="photo.id"
          :ref="(el) => setPhotoRef(el, index)"
          :style="getPhotoStyles(index)"
          class="group relative overflow-hidden rounded-xl lg:rounded-2xl cursor-pointer border border-gray-800 hover:border-pink-500 transition-colors duration-300"
          @click="openModal(photo)"
        >
          <!-- Фото -->
          <img
            :src="photo.src"
            :alt="photo.alt"
            class="w-full h-48 sm:h-56 lg:h-64 object-cover object-top transition-transform duration-500 group-hover:scale-110"
          />

          <!-- Overlay с иконкой увеличения -->
          <div
            class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          >
            <div
              class="p-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center"
            >
              <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
                />
              </svg>
            </div>
          </div>

          <!-- Подпись -->
          <div
            class="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <p class="text-white text-sm font-medium">{{ photo.alt }}</p>
          </div>
        </div>
      </div>

      <!-- Модальное окно -->
      <div
        v-if="showModal"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        @click.self="closeModal"
      >
        <!-- Кнопка закрытия -->
        <button
          @click="closeModal"
          class="absolute top-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full p-2 right-4 sm:top-6 sm:right-6 text-white hover:opacity-90 transition-opacity z-10"
        >
          <svg class="w-4 h-4 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
            />
          </svg>
        </button>

        <!-- Фото в модальном окне -->
        <div class="relative max-w-4xl max-h-[90vh]">
          <img
            v-if="selectedPhoto"
            :src="selectedPhoto.src"
            :alt="selectedPhoto.alt"
            class="w-full h-auto max-h-[80vh] object-contain rounded-lg"
          />
          <div class="mt-4 text-center">
            <p class="text-white text-lg">{{ selectedPhoto?.alt }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Дополнительные стили для лучшего отображения */
@media (max-width: 639px) {
  .h-48 {
    height: 12rem;
  }
}

@media (min-width: 640px) and (max-width: 1023px) {
  .sm\:h-56 {
    height: 14rem;
  }
}

@media (min-width: 1024px) {
  .lg\:h-64 {
    height: 16rem;
  }
}

/* Анимация для модального окна */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
