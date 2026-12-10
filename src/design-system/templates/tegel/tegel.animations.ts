import gsap from 'gsap'

export function initTegelGeometricMotion(root: HTMLElement) {
  root.querySelectorAll<SVGElement>('.tegel-accent-spin').forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 15 : -15,
      transformOrigin: '50% 50%',
      duration: 6 + idx * 0.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })
}

export function playTegelHeroSequence(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const photo = root.querySelector('.tegel-hero-mask')
  const items = root.querySelectorAll('.tegel-hero-stagger')

  if (photo) {
    tl.fromTo(
      photo,
      { clipPath: 'inset(8% 8% 8% 8%)', opacity: 0 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        duration: 1.0,
        clearProps: 'clipPath',
      }
    )
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.11,
        clearProps: 'transform',
      },
      '-=0.65'
    )
  }

  return tl
}
