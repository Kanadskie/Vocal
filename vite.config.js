import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// tailwind Vite plugin removed for Tailwind v3 (using PostCSS pipeline)
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import svgLoader from 'vite-svg-loader'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [vue(), svgLoader()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
