import { gsap } from 'gsap'

export function initMarquee(trackRef, { speed = 40 } = {}) {
  const ctx = gsap.context(() => {
    const distance = trackRef.scrollWidth / 2
    const duration = distance / speed

    gsap.to(trackRef, {
      xPercent: -50,
      ease: 'none',
      duration,
      repeat: -1,
    })
  })

  return ctx
}