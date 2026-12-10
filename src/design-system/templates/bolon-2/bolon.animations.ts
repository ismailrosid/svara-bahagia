import gsap from 'gsap'

export function initBolonCulturalAnimations(root: HTMLElement) {
  // Subtle geometric motif reveal
  root.querySelectorAll<SVGElement>('.bolon-motif-reveal').forEach((el, idx) => {
    gsap.fromTo(
      el,
      { opacity: 0.35 },
      {
        opacity: 0.85,
        duration: 3.5 + idx * 0.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }
    )
  })

  // Restrained warm ambient gold motes
  root.querySelectorAll<HTMLElement>('.bolon-mote').forEach((mote, idx) => {
    gsap.to(mote, {
      y: -24 - idx * 6,
      opacity: 0.65,
      duration: 4.5 + idx * 0.9,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })
}

export function playBolonHeroSequence(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const photo = root.querySelector('.bolon-hero-photo')
  const items = root.querySelectorAll('.bolon-hero-stagger')

  if (photo) {
    tl.from(photo, {
      scale: 0.95,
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
