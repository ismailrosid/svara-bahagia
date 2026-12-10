import gsap from 'gsap'

export function playRoxaneHeroSequence(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const maskPhoto = root.querySelector('.rx-hero-mask')
  const items = root.querySelectorAll('.rx-hero-stagger')

  if (maskPhoto) {
    tl.fromTo(
      maskPhoto,
      { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        duration: 1.1,
        clearProps: 'clipPath',
      }
    )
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
      '-=0.7'
    )
  }

  return tl
}
