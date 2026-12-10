import gsap from 'gsap'

/**
 * Animates independent Balinese tropical & architectural layers.
 * Leaves and palm fronds stay anchored at their base so they sway organically without tipping.
 */
export function initRupaBaliAtmosphereAnimations(container: HTMLElement | null) {
  if (!container) return () => {}
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return () => {}

  const ctx = gsap.context(() => {
    // Tropical foliage gentle sway (anchored at bottom)
    gsap.to('.bali-tropical-sway-left', {
      rotation: 2.4,
      duration: 5.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'bottom left',
    })

    gsap.to('.bali-tropical-sway-right', {
      rotation: -2.4,
      duration: 5.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'bottom right',
    })

    // Subtle warm sunbeam pulse
    gsap.to('.bali-sunlight-glow', {
      opacity: 0.72,
      scale: 1.05,
      duration: 6.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    // Floating warm golden motes / frangipani petals
    gsap.utils.toArray<HTMLElement>('.bali-mote').forEach((el, idx) => {
      gsap.to(el, {
        y: -24 - (idx % 3) * 10,
        x: idx % 2 === 0 ? 12 : -12,
        opacity: 0.25,
        duration: 4.5 + idx * 0.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: idx * 0.4,
      })
    })
  }, container)

  return () => ctx.revert()
}

export function playRupaBaliHeroSequence(container: HTMLElement | null) {
  if (!container) return
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.fromTo(
    container.querySelectorAll('.bali-hero-stagger'),
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.85, stagger: 0.12 }
  )
}
