import gsap from 'gsap'

export function initLivingEnvironmentAnimations(root: HTMLElement) {
  // Distant trees gentle slow sway
  const distantTrees = root.querySelectorAll<SVGElement>('.mulyo-tree-distant')
  distantTrees.forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 1.2 : -1.2,
      transformOrigin: '50% 100%',
      duration: 6 + idx * 0.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Foreground tree canopies gently sway while trunks remain firmly planted
  const canopies = root.querySelectorAll<SVGGElement>('.mulyo-canopy-sway')
  canopies.forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 1.4 : -1.4,
      y: -2,
      transformOrigin: '50% 65%',
      duration: 4.5 + idx * 0.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Flowers subtle sway
  const flowers = root.querySelectorAll<HTMLElement | SVGElement>('.mulyo-flower-sway')
  flowers.forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 3.5 : -3.5,
      y: -3,
      transformOrigin: '50% 90%',
      duration: 3.6 + (idx % 3) * 0.7,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })

  // Occasional drifting falling leaves (lightweight & capped)
  const leaves = root.querySelectorAll<HTMLElement | SVGElement>('.mulyo-falling-leaf')
  leaves.forEach((leaf, idx) => {
    const startX = (idx % 2 === 0 ? -1 : 1) * (12 + idx * 8)
    gsap.fromTo(
      leaf,
      {
        y: -30 - idx * 20,
        x: startX,
        rotation: 0,
        opacity: 0,
      },
      {
        y: 360 + idx * 35,
        x: startX + (idx % 2 === 0 ? 38 : -38),
        rotation: idx % 2 === 0 ? 140 : -140,
        opacity: 0.75,
        duration: 8 + idx * 1.4,
        delay: idx * 1.5,
        repeat: -1,
        ease: 'none',
      }
    )
  })
}

export function playHeroEntranceSequence(heroRoot: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const items = heroRoot.querySelectorAll('.mulyo-hero-stagger')
  const photo = heroRoot.querySelector('.mulyo-hero-photo')

  if (photo) {
    tl.from(photo, {
      scale: 0.94,
      opacity: 0,
      duration: 1.0,
      clearProps: 'transform',
    })
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: 24,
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
