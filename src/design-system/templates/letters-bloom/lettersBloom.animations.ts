import gsap from 'gsap'

/**
 * Animates living stationery & botanical layers:
 * - Botanical sprigs stay anchored at their base/corner so they sway gently.
 * - Delicate rose petals drift softly.
 */
export function initLettersBloomAtmosphereAnimations(container: HTMLElement | null) {
  if (!container) return () => {}
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return () => {}

  const ctx = gsap.context(() => {
    gsap.to('.bloom-sprig-left', {
      rotation: 2.0,
      duration: 5.0,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'bottom left',
    })

    gsap.to('.bloom-sprig-right', {
      rotation: -2.0,
      duration: 5.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'bottom right',
    })

    gsap.utils.toArray<HTMLElement>('.bloom-petal').forEach((el, idx) => {
      gsap.to(el, {
        y: 30 + (idx % 3) * 12,
        x: idx % 2 === 0 ? 18 : -16,
        rotation: idx % 2 === 0 ? 30 : -30,
        opacity: 0.28,
        duration: 6.0 + idx * 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: idx * 0.5,
      })
    })
  }, container)

  return () => ctx.revert()
}

export function playLettersBloomHeroSequence(container: HTMLElement | null) {
  if (!container) return
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.fromTo(
    container.querySelectorAll('.bloom-hero-stagger'),
    { y: 22, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.85, stagger: 0.12 }
  )
}
