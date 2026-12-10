import gsap from 'gsap'

export function initTimelessFloralAnimations(root: HTMLElement) {
  // Delicate botanical stems gently swaying
  const stems = root.querySelectorAll<SVGElement>('.tr-floral-sway')
  stems.forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 2.2 : -2.2,
      transformOrigin: '50% 95%',
      duration: 5 + idx * 0.7,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Translucent petals drifting across the editorial composition
  const petals = root.querySelectorAll<SVGElement>('.tr-floating-petal')
  petals.forEach((petal, idx) => {
    const startX = (idx % 2 === 0 ? -1 : 1) * (20 + idx * 14)
    gsap.fromTo(
      petal,
      {
        y: -25 - idx * 24,
        x: startX,
        rotation: idx * 25,
        opacity: 0,
      },
      {
        y: 440 + idx * 45,
        x: startX + (idx % 2 === 0 ? 55 : -55),
        rotation: idx * 25 + 160,
        opacity: 0.65,
        duration: 10 + idx * 1.6,
        delay: idx * 1.8,
        repeat: -1,
        ease: 'none',
      }
    )
  })
}

export function playTimelessHeroSequence(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const photo = root.querySelector('.tr-hero-photo')
  const items = root.querySelectorAll('.tr-hero-stagger')

  if (photo) {
    tl.from(photo, {
      scale: 1.05,
      opacity: 0,
      duration: 1.15,
      clearProps: 'transform',
    })
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        clearProps: 'transform',
      },
      '-=0.75'
    )
  }

  return tl
}
