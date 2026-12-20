import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-triggered entrance for the CTA banner: eyebrow fades up,
 * heading words slide up from behind a mask, subtext fades in,
 * then the button scales/fades in last.
 */
export function initCTAAnimation({ sectionRef, eyebrowRef, headingWordRefs, subtextRef, buttonRef }) {
  const ctx = gsap.context(() => {
    gsap.set(eyebrowRef, { opacity: 0, y: 12 })
    gsap.set(headingWordRefs, { yPercent: 110 })
    gsap.set(subtextRef, { opacity: 0, y: 12 })
    gsap.set(buttonRef, { opacity: 0, y: 10, scale: 0.96 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef,
        start: 'top 65%',
      },
      defaults: { ease: 'power4.out' },
    })

    tl.to(eyebrowRef, { opacity: 1, y: 0, duration: 0.5 })
      .to(headingWordRefs, { yPercent: 0, duration: 0.8, stagger: 0.06 }, '-=0.25')
      .to(subtextRef, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      .to(buttonRef, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.3')
  })

  if (document.fonts) {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }

  return ctx
}

/** Button hover — cream fill lifts slightly, mirrors navbar login button feel */
export function ctaButtonHoverIn(buttonEl) {
  gsap.to(buttonEl, { scale: 1.03, duration: 0.3, ease: 'power3.out' })
}

export function ctaButtonHoverOut(buttonEl) {
  gsap.to(buttonEl, { scale: 1, duration: 0.3, ease: 'power3.out' })
}
