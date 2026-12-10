import gsap from 'gsap'

export function initNostalgicGardenAnimations(root: HTMLElement) {
  // Overhanging branches gently swaying in soft breeze (anchored at origin)
  root.querySelectorAll<SVGGElement>('.agwk-branch-sway').forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 1.3 : -1.3,
      transformOrigin: idx % 2 === 0 ? '0% 0%' : '100% 0%',
      duration: 5.5 + idx * 0.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Wildflowers subtle sway (anchored at base)
  root.querySelectorAll<SVGElement>('.agwk-wildflower-sway').forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 2.0 : -2.0,
      transformOrigin: '50% 100%',
      duration: 4.5 + idx * 0.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Occasional drifting nostalgic petals
  root.querySelectorAll<SVGElement>('.agwk-petal-drift').forEach((petal, idx) => {
    const startX = (idx % 2 === 0 ? -1 : 1) * (15 + idx * 10)
    gsap.fromTo(
      petal,
      { y: -20 - idx * 20, x: startX, rotation: 0, opacity: 0 },
      {
        y: 390 + idx * 40,
        x: startX + (idx % 2 === 0 ? 40 : -40),
        rotation: idx % 2 === 0 ? 120 : -120,
        opacity: 0.6,
        duration: 11 + idx * 1.5,
        delay: idx * 1.8,
        repeat: -1,
        ease: 'none',
      }
    )
  })
}

export function playAgwkHeroSequence(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const photo = root.querySelector('.agwk-hero-photo')
  const items = root.querySelectorAll('.agwk-hero-stagger')

  if (photo) {
    tl.from(photo, {
      scale: 0.96,
      opacity: 0,
      duration: 1.1,
      clearProps: 'transform',
    })
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        clearProps: 'transform',
      },
      '-=0.7'
    )
  }

  return tl
}
