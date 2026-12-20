import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-triggered entrance for the footer: logo fades up first,
 * then link columns fade/stagger in beneath it.
 */
export function initFooterAnimation({ sectionRef, logoRef, columnRefs, bottomRef }) {
  const ctx = gsap.context(() => {
    gsap.set(logoRef, { opacity: 0, y: 16 })
    gsap.set(columnRefs, { opacity: 0, y: 16 })
    gsap.set(bottomRef, { opacity: 0 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef,
        start: 'top 80%',
      },
      defaults: { ease: 'power3.out' },
    })

    tl.to(logoRef, { opacity: 1, y: 0, duration: 0.6 })
      .to(columnRefs, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, '-=0.35')
      .to(bottomRef, { opacity: 1, duration: 0.5 }, '-=0.2')
  })

  if (document.fonts) {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }

  return ctx
}

/** Footer link hover — small rightward nudge, matches Categories row feel */
export function footerLinkHoverIn(el) {
  gsap.to(el, { x: 4, duration: 0.25, ease: 'power3.out' })
}

export function footerLinkHoverOut(el) {
  gsap.to(el, { x: 0, duration: 0.25, ease: 'power3.out' })
}
