<!-- views/HomeView.vue -->
<script setup>
import Hero from '../components/Hero.vue'
import About from '../components/About.vue'
import Programs from '../components/Programs.vue'
import AudioSamples from '../components/AudioSamples.vue'
import Testimonials from '../components/Testimonials.vue'
import Contact from '../components/Contact.vue'
import ChatBot from '../components/ChatBot.vue'
import Video from '@/components/Video.vue'
import Photo from '@/components/Photo.vue'
</script>

<template>
  <div class="bg-black text-white overflow-x-hidden">
    <main>
      <Hero />
      <About />
      <Programs />
      <!-- <AudioSamples /> -->
      <Video />
      <Photo />
      <Testimonials />
      <Contact />
      <!-- <ChatBot /> -->
    </main>
  </div>
</template>
