import { scrollToHash } from '@/utils/smoothScroll'
import { useRouter } from 'vue-router'

export default {
  mounted(el, binding) {
    const router = useRouter()

    el.addEventListener('click', (e) => {
      const href = el.getAttribute('href') || binding.value

      if (!href || !href.startsWith('#')) return

      e.preventDefault()

      if (window.location.pathname === '/') {
        scrollToHash(href)
      } else {
        router.push(`/${href}`)
      }
    })
  },
}
