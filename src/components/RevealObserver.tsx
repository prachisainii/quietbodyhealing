'use client'

import { useEffect } from 'react'

const SELECTOR =
  '.reveal-on-scroll, .reveal-line-wrap, .reveal-x-left, .reveal-x-right, .reveal-image, .reveal-image-up, .reveal-image-down, .reveal-image-right, .wordmark'

export function RevealObserver() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      // Old browsers — show everything
      document.querySelectorAll(SELECTOR).forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          } else {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    const observe = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => observer.observe(el))
    }

    observe()
    const t1 = window.setTimeout(observe, 300)
    const t2 = window.setTimeout(observe, 1200)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      observer.disconnect()
    }
  }, [])

  return null
}
