import gsap from 'gsap'

export interface RevealOptions {
  y?: number
  duration?: number
  ease?: string
  start?: string
}

export function applyScrollReveal(
  elements: HTMLElement[],
  options: RevealOptions = {}
) {
  const {
    y = 28,
    duration = 0.85,
    ease = 'power2.out',
    start = 'top 88%',
  } = options

  elements.forEach((el) => {
    gsap.from(el, {
      y,
      opacity: 0,
      duration,
      ease,
      clearProps: 'transform',
      scrollTrigger: {
        trigger: el,
        start,
        once: true,
      },
    })
  })
}

export function applyGentleParallax(
  element: HTMLElement | null,
  trigger: HTMLElement | null,
  yPercent = -10
) {
  if (!element || !trigger) return
  gsap.to(element, {
    yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.2,
    },
  })
}
