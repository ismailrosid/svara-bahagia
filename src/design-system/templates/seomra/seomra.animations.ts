import gsap from 'gsap'

/**
 * Editorial GSAP entrance sequence for Seomra:
 * - Clean clip-path image reveal
 * - Staggered typographic hierarchy entrance
 * Respects prefers-reduced-motion.
 */
export function playSeomraHeroSequence(container: HTMLElement | null) {
  if (!container) return
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  const imageWrap = container.querySelector('.seomra-hero-image')
  if (imageWrap) {
    tl.fromTo(
      imageWrap,
      { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 },
      { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.0 }
    )
  }

  tl.fromTo(
    container.querySelectorAll('.seomra-hero-stagger'),
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
    '-=0.6'
  )
}
