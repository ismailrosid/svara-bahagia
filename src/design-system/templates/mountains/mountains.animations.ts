import gsap from 'gsap'

export function initMountainAtmosphereAnimations(root: HTMLElement) {
  // Morning mist & clouds drifting gently across mountain ridges
  root.querySelectorAll<SVGElement | HTMLElement>('.mt-mist-drift').forEach((el, idx) => {
    const dir = idx % 2 === 0 ? 1 : -1
    gsap.to(el, {
      x: dir * (28 + idx * 10),
      opacity: 0.72,
      duration: 9 + idx * 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Pine treetops gently breathing (anchored at base)
  root.querySelectorAll<SVGGElement>('.mt-pine-sway').forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 1.1 : -1.1,
      transformOrigin: '50% 100%',
      duration: 5 + idx * 0.7,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })
}

export function playMountainHeroSequence(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const photo = root.querySelector('.mt-hero-photo')
  const items = root.querySelectorAll('.mt-hero-stagger')

  if (photo) {
    tl.from(photo, {
      scale: 0.95,
      opacity: 0,
      duration: 1.05,
      clearProps: 'transform',
    })
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        clearProps: 'transform',
      },
      '-=0.65'
    )
  }

  return tl
}
