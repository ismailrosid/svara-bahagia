import gsap from 'gsap'

export function initEnchantedGardenAnimations(root: HTMLElement) {
  // Distant trees gentle sway
  root.querySelectorAll<SVGElement>('.gj-tree-distant').forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 1.4 : -1.4,
      transformOrigin: '50% 100%',
      duration: 6 + idx * 0.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Lush foreground tree canopies gently breathing/swaying while trunks stay planted
  root.querySelectorAll<SVGGElement>('.gj-canopy-sway').forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 1.4 : -1.4,
      y: -2,
      transformOrigin: '50% 65%',
      duration: 4.4 + idx * 0.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Flowers subtle sway
  root.querySelectorAll<SVGElement>('.gj-flower-sway').forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 3.5 : -3.5,
      y: -3,
      transformOrigin: '50% 90%',
      duration: 3.4 + (idx % 3) * 0.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Butterflies gliding along smooth natural paths
  root.querySelectorAll<SVGElement>('.gj-butterfly').forEach((bf, idx) => {
    const dir = idx % 2 === 0 ? 1 : -1
    gsap.to(bf, {
      x: dir * (70 + idx * 25),
      y: -35 - idx * 14,
      rotation: dir * 12,
      duration: 5.5 + idx * 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Subtle floating petals
  root.querySelectorAll<SVGElement>('.gj-petal').forEach((petal, idx) => {
    const startX = (idx % 2 === 0 ? -1 : 1) * (16 + idx * 10)
    gsap.fromTo(
      petal,
      { y: -20 - idx * 18, x: startX, rotation: 0, opacity: 0 },
      {
        y: 380 + idx * 35,
        x: startX + (idx % 2 === 0 ? 45 : -45),
        rotation: idx % 2 === 0 ? 150 : -150,
        opacity: 0.72,
        duration: 9 + idx * 1.4,
        delay: idx * 1.4,
        repeat: -1,
        ease: 'none',
      }
    )
  })
}

export function playGardenHeroSequence(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const photo = root.querySelector('.gj-hero-photo')
  const items = root.querySelectorAll('.gj-hero-stagger')

  if (photo) {
    tl.from(photo, {
      scale: 0.92,
      opacity: 0,
      duration: 1.0,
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
