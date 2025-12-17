<script setup>
import { ref } from 'vue'

const isOpen = ref(false)

const toggleChat = () => {
  isOpen.value = !isOpen.value
}

const sendMessage = () => {
  window.open('https://t.me/vocal_teacher_bot', '_blank')
}
</script>

<template>
  <div class="fixed bottom-26 right-6 z-50">
    <button
      v-if="!isOpen"
      @click="toggleChat"
      class="cursor-pointer w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-full shadow-2xl flex items-center justify-center transform transition"
      aria-label="Open chat"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-8 w-8 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    </button>

    <div
      v-else
      class="w-80 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden"
    >
      <div
        class="p-4 bg-gradient-to-r from-pink-500 to-purple-600 flex justify-between items-center"
      >
        <span class="font-semibold">Нужна помощь?</span>
        <button @click="toggleChat" class="text-white cursor-pointer">×</button>
      </div>
      <div class="p-4 text-sm text-gray-300">
        Здравствуйте! Я — бот <span class="text-pink-400">VocalStudio</span>. Готов помочь с
        записью, ответить на вопросы.
      </div>
      <div class="p-4">
        <button
          @click="sendMessage"
          class="cursor-pointer w-full py-2 bg-pink-600 rounded-lg text-sm hover:bg-pink-700 transition"
        >
          Написать в Telegram
        </button>
      </div>
    </div>
  </div>
</template>
