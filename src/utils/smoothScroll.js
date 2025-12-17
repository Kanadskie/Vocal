/**
 * Универсальная функция для плавного скролла к элементу
 * @param {HTMLElement} element - Элемент, к которому нужно прокрутить
 * @param {Object} options - Опции скролла
 * @param {number} options.duration - Длительность анимации в мс
 * @param {string} options.block - Выравнивание по вертикали
 * @param {string} options.inline - Выравнивание по горизонтали
 */
export const smoothScrollTo = (element, options = {}) => {
  if (!element) return

  const { duration = 600, block = 'start', inline = 'nearest' } = options

  // Проверяем поддержку нативного smooth scroll
  const supportsSmoothScroll = 'scrollBehavior' in document.documentElement.style

  if (supportsSmoothScroll) {
    // Современные браузеры
    element.scrollIntoView({
      behavior: 'smooth',
      block,
      inline,
    })
  } else {
    // Полифилл для Safari и старых браузеров
    const startPosition = window.pageYOffset
    const targetPosition = element.getBoundingClientRect().top + startPosition
    const distance = targetPosition - startPosition
    let startTime = null

    // Функция анимации
    function animation(currentTime) {
      if (startTime === null) startTime = currentTime
      const timeElapsed = currentTime - startTime
      const progress = Math.min(timeElapsed / duration, 1)
      const easeProgress = easeInOutQuad(progress)
      const run = startPosition + distance * easeProgress

      window.scrollTo(0, run)

      if (timeElapsed < duration) {
        requestAnimationFrame(animation)
      }
    }

    // Функция плавности для полифилла
    function easeInOutQuad(t) {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
    }

    requestAnimationFrame(animation)
  }
}

/**
 * Плавный скролл к элементу по селектору
 * @param {string} selector - CSS селектор элемента
 * @param {Object} options - Опции скролла
 */
export const scrollToSelector = (selector, options = {}) => {
  const element = document.querySelector(selector)
  if (element) {
    smoothScrollTo(element, options)
  }
  return element
}

/**
 * Плавный скролл к началу страницы
 * @param {Object} options - Опции скролла
 */
export const scrollToTop = (options = {}) => {
  smoothScrollTo(document.body, options)
}

/**
 * Плавный скролл к якорю в URL
 * @param {string} hash - Хэш (#id) для скролла
 * @param {Object} options - Опции скролла
 */
export const scrollToHash = (hash, options = {}) => {
  if (!hash || !hash.startsWith('#')) return null
  return scrollToSelector(hash, options)
}

/**
 * Инициализация глобального обработчика якорных ссылок
 * @param {Function} router - Vue Router instance
 */
export const initAnchorScroll = (router) => {
  // Обработчик кликов по ссылкам с якорями
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]')
    if (!link) return

    const href = link.getAttribute('href')
    if (!href || href === '#') return

    e.preventDefault()

    // Если на главной странице - скроллим
    if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
      scrollToHash(href)
    } else {
      // Иначе переходим на главную с якорем
      router.push(`/${href}`)
    }
  })

  // Обработка якорей при загрузке страницы
  if (window.location.hash) {
    setTimeout(() => {
      scrollToHash(window.location.hash)
    }, 100)
  }
}
