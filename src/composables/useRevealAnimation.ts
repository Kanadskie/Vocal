import { ref, onMounted, onUnmounted, Ref } from 'vue'

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

interface RevealOptions {
  elementRef?: Ref<HTMLElement | null>
  direction?: Direction
  distance?: number
  duration?: number
  threshold?: number
  triggerOnScroll?: boolean
  delay?: number
  once?: boolean
}

export function useRevealAnimation(options: RevealOptions = {}) {
  const {
    elementRef: externalRef,
    direction = 'up',
    distance = 50,
    duration = 1000,
    threshold = 0.1,
    triggerOnScroll = true,
    delay = 0,
    once = true,
  } = options

  const isRevealed = ref(false)
  const internalRef = ref<HTMLElement | null>(null)

  // Используем внешний ref если он передан, иначе внутренний
  const elementRef = externalRef || internalRef

  const getInitialTransform = () => {
    switch (direction) {
      case 'up':
        return `translateY(${distance}px)`
      case 'down':
        return `translateY(-${distance}px)`
      case 'left':
        return `translateX(${distance}px)`
      case 'right':
        return `translateX(-${distance}px)`
      case 'none':
        return ''
      default:
        return `translateY(${distance}px)`
    }
  }

  const getInitialStyles = () => ({
    opacity: 0,
    transform: getInitialTransform(),
    transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
    willChange: 'opacity, transform',
  })

  const getFinalStyles = () => ({
    opacity: 1,
    transform: 'translate(0, 0)',
    transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
    willChange: 'opacity, transform',
  })

  const animationStyles = ref(getInitialStyles())

  const reveal = () => {
    if (isRevealed.value) return
    console.log('🟢 Reveal animation triggered!')
    isRevealed.value = true
    animationStyles.value = getFinalStyles()
  }

  const manualReveal = () => {
    console.log('🔵 Manual reveal called')
    reveal()
  }

  onMounted(() => {
    console.log('🟡 useRevealAnimation mounted, elementRef:', elementRef.value)

    setTimeout(() => {
      if (!elementRef.value) {
        console.warn('⚠️ Element ref is still null')
        return
      }

      console.log('✅ Element ref found:', elementRef.value)

      if (triggerOnScroll) {
        console.log('🔍 Setting up IntersectionObserver...')

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              console.log('📊 Intersection entry:', {
                isIntersecting: entry.isIntersecting,
                ratio: entry.intersectionRatio,
                time: Date.now(),
              })

              if (entry.isIntersecting && entry.intersectionRatio > threshold) {
                console.log('🎯 Element is intersecting! Starting animation...')
                setTimeout(() => {
                  reveal()
                }, delay)

                if (once) {
                  observer.unobserve(entry.target)
                }
              }
            })
          },
          {
            threshold: threshold,
            rootMargin: '-100px 0px -100px 0px', // ОТРИЦАТЕЛЬНЫЕ значения - сработает только когда элемент ВНУТРИ viewport
          }
        )

        observer.observe(elementRef.value)
        console.log('👁️ Observer attached')

        onUnmounted(() => {
          observer.disconnect()
        })
      } else {
        console.log('⚡ Trigger on load')
        setTimeout(reveal, delay)
      }
    }, 300)
  })

  return {
    isRevealed,
    animationStyles,
    elementRef,
    reveal: manualReveal,
    reset: () => {
      isRevealed.value = false
      animationStyles.value = getInitialStyles()
    },
  }
}
