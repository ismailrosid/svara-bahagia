import gsap from 'gsap'

export function initNewsEditorialMotion(root: HTMLElement) {
  const stems = root.querySelectorAll<SVGElement>('.news-botanical-sway')
  stems.forEach((el, idx) => {
    gsap.to(el, {
      rotation: idx % 2 === 0 ? 1.8 : -1.8,
      transformOrigin: '50% 95%',
      duration: 5.5 + idx * 0.7,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })
}

export function playNewsMagazineReveal(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const maskPhoto = root.querySelector('.news-hero-mask')
  const items = root.querySelectorAll('.news-hero-stagger')

  if (maskPhoto) {
    tl.fromTo(
      maskPhoto,
      { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        duration: 1.05,
        clearProps: 'clipPath',
      }
    )
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        clearProps: 'transform',
      },
      '-=0.65'
    )
  }

  return tl
}
