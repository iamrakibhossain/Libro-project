import { gsap } from 'gsap'

/**
 * Runs the Hero section's entrance animation:
 * heading words flip up, subtext + search bar fade in,
 * then decorative shapes fade in and float continuously.
 */
export function initHeroAnimation({ wordRefs, subtextRef, searchRef, floatRefs }) {
  const ctx = gsap.context(() => {
    gsap.set(wordRefs, {
      opacity: 0,
      y: 40,
      rotateX: -40,
      transformOrigin: '50% 100%',
    })
    gsap.set(subtextRef, { opacity: 0, y: 16 })
    gsap.set(searchRef, { opacity: 0, y: 16, scale: 0.97 })
    gsap.set(floatRefs, { opacity: 0 })

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 1.3 })

    tl.to(wordRefs, {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 0.9,
      stagger: 0.12,
    })
      .to(subtextRef, { opacity: 1, y: 0, duration: 0.6 }, '-=0.5')
      .to(searchRef, { opacity: 1, y: 0, scale: 1, duration: 0.6 }, '-=0.4')
      .to(floatRefs, { opacity: 1, duration: 0.8, stagger: 0.15 }, '-=0.6')

    // continuous gentle float for background book shapes
    floatRefs.forEach((el, i) => {
      gsap.to(el, {
        y: i % 2 === 0 ? -18 : 18,
        duration: 3 + i * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.8 + i * 0.2,
      })
    })
  })

  return ctx
}