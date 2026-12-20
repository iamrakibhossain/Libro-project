import { gsap } from 'gsap'

/**
 * Runs the Navbar's entrance animation:
 * logo letters flip up, then the middle dot expands
 * into the nav-links pill, then the links fade in.
 */
export function initNavbarAnimation({ letterRefs, middleRef, linkItemsRef, fullWidth }) {
  const ctx = gsap.context(() => {
    gsap.set(middleRef, { width: 16, height: 16, borderRadius: 999 })
    gsap.set(linkItemsRef, { opacity: 0, y: 6 })
    gsap.set(letterRefs, {
      opacity: 0,
      y: 24,
      rotateX: -60,
      transformOrigin: '50% 100%',
    })

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

    tl.to(letterRefs, {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 0.7,
      stagger: 0.05,
    })
      .to(middleRef, { width: fullWidth, height: 48, duration: 1.1 }, '-=0.4')
      .to(
        linkItemsRef,
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out' },
        '-=0.45'
      )
  })

  return ctx
}

/** Login button hover — fill sweeps up from the bottom */
export function fillButtonIn(fillEl, textEl) {
  gsap.to(fillEl, { scaleY: 1, duration: 0.4, ease: 'power3.out' })
  gsap.to(textEl, { color: 'var(--color-cream)', duration: 0.35 })
}

export function fillButtonOut(fillEl, textEl) {
  gsap.to(fillEl, { scaleY: 0, duration: 0.35, ease: 'power3.in' })
  gsap.to(textEl, { color: 'var(--color-ink)', duration: 0.3 })
}

/** Sets the initial position of a nav link's two letter layers */
export function initRollLetters(topLetters, bottomLetters) {
  gsap.set(topLetters, { yPercent: 0 })
  gsap.set(bottomLetters, { yPercent: 100 })
}

/** Nav link hover — per-letter roll, staggered from the center outward */
export function rollTextIn(topLetters, bottomLetters) {
  gsap.to(topLetters, {
    yPercent: -100,
    duration: 0.3,
    ease: 'power2.inOut',
    stagger: { each: 0.025, from: 'center' },
  })
  gsap.to(bottomLetters, {
    yPercent: 0,
    duration: 0.3,
    ease: 'power2.inOut',
    stagger: { each: 0.025, from: 'center' },
  })
}

export function rollTextOut(topLetters, bottomLetters) {
  gsap.to(topLetters, {
    yPercent: 0,
    duration: 0.3,
    ease: 'power2.inOut',
    stagger: { each: 0.025, from: 'center' },
  })
  gsap.to(bottomLetters, {
    yPercent: 100,
    duration: 0.3,
    ease: 'power2.inOut',
    stagger: { each: 0.025, from: 'center' },
  })
}