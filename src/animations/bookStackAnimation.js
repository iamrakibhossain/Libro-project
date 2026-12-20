import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Sticky stacked cards (Book of the Week / Month / Year) — same core
 * mechanism as Skiper UI's StickyCard002: the section is pinned with
 * ScrollTrigger, each incoming card slides straight up from y:100%
 * (fully below, out of view) to y:0%, fully covering the previous card
 * as it arrives. The outgoing card scales down + rotates in place underneath.
 * Each incoming card's cover also "develops": a curtain wipes away while
 * the cover goes grayscale/blurred -> full color/sharp, in sync with the slide.
 *
 * IMPORTANT: yPercent is baked into a pixel transform based on the element's
 * height *at the moment gsap.set runs*. If custom fonts load afterwards and
 * reflow the card (changing its height), that baked-in offset goes stale and
 * a sliver of the "hidden" card peeks into view. To guard against this, the
 * initial positions are re-applied on every ScrollTrigger "refreshInit"
 * (font load / resize), and the component itself waits for fonts to be
 * ready before calling this in the first place — plus a small 2% buffer.
 */
export function initBookStackAnimation({ wrapperRef, cardRefs, coverRefs, curtainRefs }) {
  const ctx = gsap.context(() => {
    const total = cardRefs.length

    const applyInitialStates = () => {
      cardRefs.forEach((card, i) => {
        if (i === 0) {
          gsap.set(card, { yPercent: 0, scale: 1, rotation: 0 })
        } else {
          gsap.set(card, { yPercent: 102, scale: 1, rotation: 0 })
        }
      })
    }

    // curtain/cover states only need to be set once — they don't depend on height
    cardRefs.forEach((_, i) => {
      if (i === 0) {
        gsap.set(curtainRefs[i], { scaleX: 0 })
        gsap.set(coverRefs[i], { filter: 'grayscale(0) blur(0px)', opacity: 1, scale: 1 })
      } else {
        gsap.set(curtainRefs[i], { scaleX: 1, transformOrigin: 'right center' })
        gsap.set(coverRefs[i], { filter: 'grayscale(1) blur(10px)', opacity: 0.5, scale: 1.06 })
      }
    })

    applyInitialStates()

    const tl = gsap.timeline({
  scrollTrigger: {
    trigger: wrapperRef,
    start: 'top top',
    // small buffer (+0.4 viewport) after the last transition finishes,
    // so the scrubbed timeline (which lags scroll slightly) has time
    // to fully catch up before the pin releases — otherwise it snaps
    // to its resting position right as the section unpins.
    end: `+=${window.innerHeight * (total - 1 + 0.8)}`,
    pin: true,
    pinSpacing: true,
    scrub: 0.3,
    refreshInit: applyInitialStates,
  },
})

    for (let i = 0; i < total - 1; i++) {
      const current = cardRefs[i]
      const next = cardRefs[i + 1]
      const nextCurtain = curtainRefs[i + 1]
      const nextCover = coverRefs[i + 1]

      tl.to(current, { scale: 0.7, rotation: 5, duration: 1, ease: 'none' }, i)
        .to(next, { yPercent: 0, duration: 1, ease: 'none' }, i)
        .to(nextCurtain, { scaleX: 0, duration: 1, ease: 'none' }, i)
        .to(nextCover, { filter: 'grayscale(0) blur(0px)', opacity: 1, scale: 1, duration: 1, ease: 'none' }, i)
    }

    const resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh())
    resizeObserver.observe(wrapperRef)

    return () => resizeObserver.disconnect()
  })

  return ctx
}