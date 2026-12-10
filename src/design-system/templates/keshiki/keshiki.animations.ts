import gsap from 'gsap'

/**
 * Animates independent Japanese scenic layers:
 * - Flowering branches stay anchored at their corner origin so they sway gently.
 * - Calm water shimmer and drifting petals move slowly without distracting from text.
 */
export function initKeshikiAtmosphereAnimations(container: HTMLElement | null) {
  if (!container) return () => {}
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return () => {}

  const ctx = gsap.context(() => {
    gsap.to('.keshiki-branch-left', {
      rotation: 1.8,
      duration: 5.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'top left',
    })

    gsap.to('.keshiki-branch-right', {
      rotation: -1.8,
      duration: 6.0,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'top right',
    })

    gsap.to('.keshiki-mist-drift', {
      x: 22,
      opacity: 0.65,
      duration: 8.0,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    gsap.to('.keshiki-water-shimmer', {
      scaleX: 1.04,
      opacity: 0.5,
      duration: 4.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    gsap.utils.toArray<HTMLElement>('.keshiki-petal').forEach((el, idx) => {
      gsap.to(el, {
        y: 36 + (idx % 3) * 14,
        x: idx % 2 === 0 ? 22 : -18,
        rotation: idx % 2 === 0 ? 35 : -35,
        opacity: 0.25,
        duration: 6.5 + idx * 0.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: idx * 0.6,
      })
    })
  }, container)

  return () => ctx.revert()
}

export function playKeshikiHeroSequence(container: HTMLElement | null) {
  if (!container) return
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
  tl.fromTo(
    container.querySelectorAll('.keshiki-hero-stagger'),
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.85, stagger: 0.12 }
  )
}
