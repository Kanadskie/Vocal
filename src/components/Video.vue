<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRevealAnimation } from '@/composables/useRevealAnimation'

// Импорт видео
import video1 from '@/assets/video/v1.mp4'
// import video2 from '@/assets/video/v2.mp4'
// import video3 from '@/assets/video/v3.mp4'
// import video4 from '@/assets/video/v4.mp4'
// import video5 from '@/assets/video/v5.mp4'
import video6 from '@/assets/video/v6.mp4'
// import video7 from '@/assets/video/v7.mp4'
// import video8 from '@/assets/video/v8.mp4'
// import video9 from '@/assets/video/v9.mp4'

// Импорт превью
import thumb1 from '@/assets/video/thumbnail/thumb1.jpg'
// import thumb2 from '@/assets/video/thumbnail/thumb2.jpg'
// import thumb3 from '@/assets/video/thumbnail/thumb3.jpg'
// import thumb4 from '@/assets/video/thumbnail/thumb4.jpg'
// import thumb5 from '@/assets/video/thumbnail/thumb5.jpg'
import thumb6 from '@/assets/video/thumbnail/thumb6.jpg'
// import thumb7 from '@/assets/video/thumbnail/thumb7.jpg'
// import thumb8 from '@/assets/video/thumbnail/thumb8.jpg'
// import thumb9 from '@/assets/video/thumbnail/thumb9.jpg'

const videos = ref([
  { id: 1, src: video1, thumbnail: thumb1, isVertical: true },
  // { id: 2, src: video2, thumbnail: thumb2, isVertical: true },
  // { id: 3, src: video3, thumbnail: thumb3, isVertical: true },
  // { id: 4, src: video4, thumbnail: thumb4, isVertical: true },
  // { id: 5, src: video5, thumbnail: thumb5, isVertical: true },
  { id: 6, src: video6, thumbnail: thumb6, isVertical: true },
  // { id: 7, src: video7, thumbnail: thumb7, isVertical: true },
  // { id: 8, src: video8, thumbnail: thumb8, isVertical: true },
  // { id: 9, src: video9, thumbnail: thumb9, isVertical: true },
])

const activeIndex = ref(0)
const isPlaying = ref(false)
const isTransitioning = ref(false)
const volume = ref(0.7)
const isMuted = ref(false)
const videoRef = ref(null)

// Новые состояния для полосы перемотки
const currentTime = ref(0)
const duration = ref(0)
const showTimeTooltip = ref(false)
const tooltipTime = ref(0)
const tooltipPosition = ref(0)

// Состояние для скрытия инструментов
const showControls = ref(false)
let controlsTimeout = null

// Refs для анимаций
const titleRef = ref(null)
const subtitleRef = ref(null)
const videoPlayerRef = ref(null)
const galleryTitleRef = ref(null)

// Инициализируем массив рефов для миниатюр
const thumbnailRefs = ref([])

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

const videoPlayerAnimation = useRevealAnimation({
  elementRef: videoPlayerRef,
  direction: 'up',
  distance: 40,
  duration: 1000,
  triggerOnScroll: true,
  delay: 500,
})

const galleryTitleAnimation = useRevealAnimation({
  elementRef: galleryTitleRef,
  direction: 'left',
  distance: 30,
  duration: 800,
  triggerOnScroll: true,
  delay: 600,
})

// Создаем анимации для миниатюр
const thumbnailAnimations = videos.value.map((_, index) => {
  const thumbnailRef = ref(null)
  thumbnailRefs.value[index] = thumbnailRef

  return useRevealAnimation({
    elementRef: thumbnailRef,
    direction: 'up',
    distance: 30,
    duration: 700,
    triggerOnScroll: true,
    delay: 700 + index * 100,
  })
})

// Функция для установки ref миниатюры
const setThumbnailRef = (el, index) => {
  if (el && thumbnailRefs.value[index]) {
    thumbnailRefs.value[index].value = el
  }
}

// Функция для получения стилей миниатюры
const getThumbnailStyles = (index) => {
  if (thumbnailAnimations[index]) {
    return thumbnailAnimations[index].animationStyles.value
  }
  return {}
}

const activeVideo = computed(() => videos.value[activeIndex.value])

// Инициализация видео при загрузке
watch(
  () => activeVideo.value,
  () => {
    if (videoRef.value) {
      videoRef.value.volume = volume.value
      videoRef.value.muted = isMuted.value
      // Сбрасываем время при смене видео
      currentTime.value = 0
      duration.value = videoRef.value.duration || 0
    }
  },
  { immediate: true }
)

// Форматирование времени в MM:SS
const formatTime = (time) => {
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
}

// Обновление времени видео
const updateTime = () => {
  if (videoRef.value) {
    currentTime.value = videoRef.value.currentTime
    duration.value = videoRef.value.duration || 0
  }
}

// Показать инструменты
const showVideoControls = () => {
  showControls.value = true

  // Скрыть через 3 секунды если видео играет
  if (isPlaying.value) {
    clearTimeout(controlsTimeout)
    controlsTimeout = setTimeout(() => {
      if (isPlaying.value) {
        showControls.value = false
      }
    }, 3000)
  }
}

// Скрыть инструменты
const hideVideoControls = () => {
  if (isPlaying.value) {
    clearTimeout(controlsTimeout)
    controlsTimeout = setTimeout(() => {
      if (isPlaying.value) {
        showControls.value = false
      }
    }, 3000)
  }
}

// ПЕРЕМОТКА ВИДЕО
const handleSeek = (event) => {
  if (!videoRef.value || duration.value === 0) return

  const progressBar = event.currentTarget
  const rect = progressBar.getBoundingClientRect()
  const percent = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
  const newTime = percent * duration.value

  // Мгновенная перемотка
  videoRef.value.currentTime = newTime
  currentTime.value = newTime

  // Показать инструменты при перемотке
  showVideoControls()
}

// Обновление подсказки времени
const updateTooltip = (event) => {
  if (!videoRef.value || duration.value === 0) return

  const progressBar = event.currentTarget
  const rect = progressBar.getBoundingClientRect()
  const percent = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
  const time = percent * duration.value

  tooltipTime.value = time
  tooltipPosition.value = percent * 100
  showTimeTooltip.value = true
}

// Скрытие подсказки
const hideTooltip = () => {
  showTimeTooltip.value = false
}

// Клик по видео
const handleVideoClick = () => {
  playVideo()
}

const playVideo = async () => {
  if (!videoRef.value) return
  try {
    if (isPlaying.value) {
      videoRef.value.pause()
      isPlaying.value = false
      // При паузе показываем инструменты
      showControls.value = true
    } else {
      await videoRef.value.play()
      isPlaying.value = true
      // При воспроизведении скрываем через 3 секунды
      setTimeout(() => {
        if (isPlaying.value) {
          showControls.value = false
        }
      }, 3000)
    }
  } catch (e) {
    console.warn('Video playback prevented:', e)
    isPlaying.value = false
  }
}

const toggleMute = () => {
  isMuted.value = !isMuted.value
  if (videoRef.value) {
    videoRef.value.muted = isMuted.value
    if (!isMuted.value && volume.value === 0) {
      volume.value = 0.7
      videoRef.value.volume = 0.7
    }
  }

  // Показать инструменты при изменении громкости
  showVideoControls()
}

const changeVolume = (value) => {
  const newVolume = parseFloat(value)
  volume.value = newVolume
  if (videoRef.value) {
    videoRef.value.volume = newVolume
    videoRef.value.muted = newVolume === 0
  }
  if (newVolume > 0 && isMuted.value) {
    isMuted.value = false
  }

  // Показать инструменты при изменении громкости
  showVideoControls()
}

const goToVideo = async (index) => {
  if (isTransitioning.value || index === activeIndex.value) return

  isTransitioning.value = true
  isPlaying.value = false

  // Небольшая задержка для анимации
  await new Promise((resolve) => setTimeout(resolve, 300))

  activeIndex.value = index
  if (videoRef.value) {
    videoRef.value.load()
    // Сбрасываем время при переключении видео
    currentTime.value = 0
  }

  isTransitioning.value = false
}

const nextVideo = () => {
  const nextIndex = (activeIndex.value + 1) % videos.value.length
  goToVideo(nextIndex)
}

const prevVideo = () => {
  const prevIndex = (activeIndex.value - 1 + videos.value.length) % videos.value.length
  goToVideo(prevIndex)
}

// Обработчики событий видео
const handleVideoPlay = () => {
  isPlaying.value = true
}

const handleVideoPause = () => {
  isPlaying.value = false
}

const handleTimeUpdate = () => {
  updateTime()
}

const handleLoadedMetadata = () => {
  if (videoRef.value) {
    duration.value = videoRef.value.duration
  }
}

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.playsInline = true
    videoRef.value.setAttribute('playsinline', '')
    videoRef.value.setAttribute('webkit-playsinline', '')

    // Добавляем обработчики событий
    videoRef.value.addEventListener('timeupdate', handleTimeUpdate)
    videoRef.value.addEventListener('loadedmetadata', handleLoadedMetadata)

    // Запускаем интервал для обновления времени
    const interval = setInterval(updateTime, 100)

    // Очистка при размонтировании
    onUnmounted(() => {
      clearInterval(interval)
      clearTimeout(controlsTimeout)
      videoRef.value?.removeEventListener('timeupdate', handleTimeUpdate)
      videoRef.value?.removeEventListener('loadedmetadata', handleLoadedMetadata)
    })
  }
})
</script>

<template>
  <section id="video" class="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-900">
    <div class="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
      <!-- Заголовок -->
      <div class="text-center mb-12 lg:mb-16">
        <h2
          ref="titleRef"
          :style="titleAnimation.animationStyles.value"
          class="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-4 lg:mb-6"
        >
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-bold"
            >Видео</span
          >
        </h2>
        <p
          ref="subtitleRef"
          :style="subtitleAnimation.animationStyles.value"
          class="text-sm sm:text-lg lg:text-xl text-gray-400 max-w-3xl mx-auto"
        >
          Посмотрите видеоролики, на которых мои ученики исполняют различные песни, от первых нот до
          уверенного пения на сцене
        </p>
      </div>

      <!-- Основной контент -->
      <div class="grid lg:grid-cols-2 gap-6 lg:gap-8">
        <!-- Видео плеер -->
        <div class="lg:col-span-1">
          <div
            ref="videoPlayerRef"
            :style="videoPlayerAnimation.animationStyles.value"
            class="relative"
            @mouseenter="showVideoControls"
            @mousemove="showVideoControls"
            @mouseleave="hideVideoControls"
          >
            <!-- Основной контейнер видео -->
            <div
              :class="[
                'relative bg-gray-900 border border-pink-500',
                isTransitioning ? 'opacity-50' : 'opacity-100',
                activeVideo.isVertical ? 'aspect-[9/16] max-h-[500px] mx-auto' : 'aspect-video',
              ]"
              style="border-radius: 0.75rem; overflow: hidden"
            >
              <!-- Video container -->
              <div
                class="relative inset-0 bg-gray-900"
                style="border-radius: inherit; overflow: hidden"
              >
                <video
                  ref="videoRef"
                  :src="activeVideo.src"
                  class="w-full h-full object-contain cursor-pointer"
                  style="border-radius: inherit"
                  @play="handleVideoPlay"
                  @pause="handleVideoPause"
                  @click="handleVideoClick"
                />
              </div>

              <!-- Play button - показывается когда видео не играет -->
              <div
                v-if="!isPlaying"
                class="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer"
                style="border-radius: inherit"
                @click="playVideo"
              >
                <div class="text-center">
                  <div
                    class="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center mx-auto mb-3 sm:mb-4"
                    style="
                      clip-path: circle(50% at 50% 50%);
                      -webkit-clip-path: circle(50% at 50% 50%);
                    "
                  >
                    <svg class="w-6 h-6 sm:w-8 sm:h-8" fill="white" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p class="text-gray-300 text-xs sm:text-sm">Нажмите для просмотра</p>
                </div>
              </div>

              <!-- ПОЛОСА ПЕРЕМОТКИ -->
              <div
                class="absolute bottom-16 left-0 right-0 px-3 sm:px-4 transition-all duration-300 ease-in-out"
                :class="
                  showControls
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4 pointer-events-none'
                "
              >
                <!-- Подсказка времени при наведении -->
                <div
                  v-if="showTimeTooltip && showControls"
                  class="absolute bottom-full mb-2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs font-medium whitespace-nowrap"
                  :style="{ left: `${tooltipPosition}%` }"
                >
                  {{ formatTime(tooltipTime) }}
                </div>

                <!-- Контейнер полосы прогресса -->
                <div
                  class="relative h-1 group cursor-pointer"
                  @click="handleSeek"
                  @mousemove="updateTooltip"
                  @mouseleave="hideTooltip"
                >
                  <!-- Фон полосы прогресса -->
                  <div class="absolute inset-0 bg-gray-700/60 rounded-full overflow-hidden"></div>

                  <!-- Заполненная часть прогресса -->
                  <div
                    class="absolute inset-y-0 left-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full transition-all duration-150"
                    :style="{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }"
                  ></div>

                  <!-- Ползунок -->
                  <div
                    class="absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg transition-all duration-150"
                    :style="{
                      left: `${duration > 0 ? (currentTime / duration) * 100 : 0}%`,
                      marginLeft: '-8px',
                    }"
                  ></div>
                </div>

                <!-- Время видео -->
                <div class="flex justify-between items-center mt-2">
                  <span class="text-xs sm:text-sm text-gray-300 font-medium">
                    {{ formatTime(currentTime) }}
                  </span>
                  <span class="text-xs sm:text-sm text-gray-400">
                    {{ formatTime(duration) }}
                  </span>
                </div>
              </div>

              <!-- Video controls -->
              <div
                class="absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300 ease-in-out"
                :class="
                  showControls
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4 pointer-events-none'
                "
              >
                <div class="flex items-center justify-between gap-2 h-8 sm:h-10">
                  <!-- Play/Pause button -->
                  <button
                    @click="playVideo"
                    class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 hover:bg-white/30 transition-colors"
                    style="
                      clip-path: circle(50% at 50% 50%);
                      -webkit-clip-path: circle(50% at 50% 50%);
                    "
                  >
                    <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path v-if="!isPlaying" d="M8 5v14l11-7z" />
                      <path v-else d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                  </button>

                  <!-- Volume control -->
                  <div class="flex items-center gap-2 flex-1 min-w-0 h-full">
                    <!-- Mute button -->
                    <button
                      @click="toggleMute"
                      class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-white/10 transition-colors"
                      style="
                        clip-path: circle(50% at 50% 50%);
                        -webkit-clip-path: circle(50% at 50% 50%);
                      "
                    >
                      <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <!-- Muted icon -->
                        <path
                          v-if="isMuted || volume === 0"
                          d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"
                        />
                        <!-- Low volume icon (volume < 0.3) -->
                        <path v-else-if="volume < 0.3" d="M7 9v6h4l5 5V4l-5 5H7z" />
                        <!-- Medium volume icon (volume < 0.7) -->
                        <path
                          v-else-if="volume < 0.7"
                          d="M3,9v6h4l5,5V4L7,9H3z M16.5,12c0-1.8-1-3.3-2.5-4V16C15.5,15.3,16.5,13.8,16.5,12z"
                        />
                        <!-- High volume icon (volume >= 0.7) -->
                        <path
                          v-else
                          d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"
                        />
                      </svg>
                    </button>

                    <!-- Volume slider -->
                    <div class="relative flex-1 min-w-0 h-full flex items-center">
                      <div class="relative w-full h-1 group">
                        <!-- Фон полосы громкости -->
                        <div class="absolute inset-0 bg-gray-700/60 rounded-full"></div>

                        <!-- Заполненная часть громкости -->
                        <div
                          class="absolute h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full transition-all duration-150"
                          :style="{ width: `${volume * 100}%` }"
                        ></div>

                        <!-- Ползунок громкости -->
                        <div
                          class="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-sm transition-all duration-150"
                          :style="{ left: `${volume * 100}%`, marginLeft: '-6px' }"
                        ></div>

                        <!-- Скрытый input для управления громкостью -->
                        <input
                          type="range"
                          v-model="volume"
                          @input="changeVolume($event.target.value)"
                          min="0"
                          max="1"
                          step="0.1"
                          class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                      </div>
                    </div>
                  </div>

                  <!-- Current video info -->
                  <div
                    class="rounded-full px-3 py-1 flex-shrink-0 h-full flex items-center"
                    style="
                      clip-path: circle(50% at 50% 50%);
                      -webkit-clip-path: circle(50% at 50% 50%);
                    "
                  >
                    <span class="text-white text-xs sm:text-sm whitespace-nowrap">
                      {{ activeIndex + 1 }} / {{ videos.length }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Галерея -->
        <div class="md:col-span-1">
          <div class="space-y-4 h-full flex flex-col">
            <div
              ref="galleryTitleRef"
              :style="galleryTitleAnimation.animationStyles.value"
              class="bg-gray-800/50 p-4"
              style="border-radius: 0.75rem"
            >
              <h2 class="text-lg font-medium text-white mb-4 flex items-center gap-2">
                <svg class="w-5 h-5 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 6h16v12H4z" fill="none" />
                  <path
                    d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12z"
                  />
                </svg>
                Все видео ({{ videos.length }})
              </h2>

              <!-- Адаптивная сетка -->
              <div
                class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6 max-h-[300px] sm:max-h-[350px] md:max-h-[420px] overflow-y-auto p-2 custom-scrollbar"
              >
                <button
                  v-for="(video, index) in videos"
                  :key="video.id"
                  :ref="(el) => setThumbnailRef(el, index)"
                  :style="getThumbnailStyles(index)"
                  @click="goToVideo(index)"
                  :disabled="isTransitioning"
                  :class="[
                    'group relative aspect-square overflow-hidden cursor-pointer',
                    activeIndex === index ? 'ring-2 ring-pink-500' : 'ring-1 ring-gray-700',
                  ]"
                  style="border-radius: 0.5rem"
                >
                  <!-- Thumbnail -->
                  <img
                    :src="video.thumbnail"
                    class="w-full h-full object-cover object-top"
                    style="border-radius: inherit"
                  />

                  <!-- Overlay -->
                  <div
                    class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                    style="border-radius: inherit"
                  >
                    <div class="absolute top-1.5 sm:top-2 left-1.5 sm:left-2">
                      <div
                        :class="[
                          'flex items-center justify-center text-xs font-medium',
                          activeIndex === index
                            ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                            : 'bg-gray-900/80 text-gray-300',
                        ]"
                        style="
                          width: 1.25rem;
                          height: 1.25rem;
                          clip-path: circle(50% at 50% 50%);
                          -webkit-clip-path: circle(50% at 50% 50%);
                        "
                      >
                        {{ index + 1 }}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Для больших экранов - увеличиваем скругление */
@media (min-width: 1024px) {
  [style*='border-radius: 0.75rem'] {
    border-radius: 1rem !important;
  }
}

/* Кастомный скроллбар */
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: #4b5563 #1f2937;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

@media (min-width: 640px) {
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
  }
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #1f2937;
  border-radius: 3px;
  margin: 2px 0;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #4b5563;
  border-radius: 3px;
}

/* Mobile optimizations */
@media (max-width: 639px) {
  .aspect-square {
    aspect-ratio: 1/1;
  }
}

/* Touch-friendly buttons */
button {
  touch-action: manipulation;
}

/* Video cursor */
video {
  cursor: pointer;
}

/* Safari-specific fixes */
@supports (-webkit-hyphens: none) {
  video {
    -webkit-mask-image: -webkit-radial-gradient(white, black);
  }

  /* Все элементы с border-radius должны иметь префиксы */
  [style*='border-radius'] {
    -webkit-border-radius: inherit !important;
  }
}

/* Для маленьких экранов - меньшие скругления */
@media (max-width: 640px) {
  button[style*='border-radius: 0.5rem'] {
    border-radius: 0.375rem !important;
  }
}

/* Анимация для подсказки времени */
[style*='transform -translate-x-1/2'] {
  transition: opacity 0.2s ease;
}

/* Стили для полосы прогресса */
.bg-gradient-to-r {
  background-size: 100% 100%;
  background-position: 0% 0%;
}

/* Плавное появление подсказки времени */
[style*='bottom-full'] {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

/* Плавное появление/скрытие элементов управления */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Отключаем pointer events когда скрыто */
.pointer-events-none {
  pointer-events: none;
}

/* Ховер эффекты */
.hover\:bg-white\/30:hover {
  background-color: rgba(255, 255, 255, 0.3);
}

.hover\:bg-white\/10:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
</style>
