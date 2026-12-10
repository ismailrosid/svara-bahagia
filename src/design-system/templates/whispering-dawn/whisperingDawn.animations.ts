import gsap from 'gsap'

/**
 * Animates independent sunrise garden layers:
 * - Sunrise glow breathes softly
 * - Morning mist drifts horizontally
 * - Anchored botanical foliage sways gently from bottom origin
 * - Dewdrop light sparkles shimmer
 */
export function initWhisperingDawnAtmosphereAnimations(container: HTMLElement | null) {
  if (!container) return () => {}
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return () => {}

  const ctx = gsap.context(() => {
    gsap.to('.dawn-sun-glow', {
      scale: 1.08,
      opacity: 0.78,
      duration: 6.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    gsap.to('.dawn-mist-1', {
      x: 28,
      opacity: 0.55,
      duration: 8.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    gsap.to('.dawn-mist-2', {
      x: -24,
      opacity: 0.45,
      duration: 9.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    gsap.to('.dawn-foliage-left', {
      rotation: 2.2,
      duration: 5.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'bottom left',
    })

    gsap.to('.dawn-foliage-right', {
      rotation: -2.2,
      duration: 5.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'bottom right',
    })

    gsap.utils.toArray<HTMLElement>('.dawn-dew').forEach((el, idx) => {
      gsap.to(el, {
        opacity: 0.25,
        scale: 1.35,
        duration: 3.2 + idx * 0.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: idx * 0.5,
      })
    })
  }, container)

  return () => ctx.revert()
}

export function playWhisperingDawnHeroSequence(container: HTMLElement | null) {
  if (!container) return
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
  tl.fromTo(
    container.querySelectorAll('.dawn-hero-stagger'),
    { y: 22, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 }
  )
}
