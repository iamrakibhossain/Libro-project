import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-triggered entrance: eyebrow fades in, heading words slide up
 * from behind a mask, rows fade in, then each category name slides up
 * from its own mask right after.
 */
export function initCategoriesAnimation({
  sectionRef,
  eyebrowRef,
  headingWordRefs,
  rowRefs,
  nameRefs,
}) {
  const ctx = gsap.context(() => {
    gsap.set(eyebrowRef, { opacity: 0, y: 12 })
    gsap.set(headingWordRefs, { yPercent: 110 })
    gsap.set(rowRefs, { opacity: 0 })
    gsap.set(nameRefs, { yPercent: 110 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef,
        start: 'top 60%',
        toggleActions: 'restart none none reverse',
      },
      defaults: { ease: 'power4.out' },
    })

    tl.to(eyebrowRef, { opacity: 1, y: 0, duration: 0.5 })
      .to(headingWordRefs, { yPercent: 0, duration: 0.8, stagger: 0.08 }, '-=0.3')
      .to(rowRefs, { opacity: 1, duration: 0.4, stagger: 0.06 }, '-=0.3')
      .to(nameRefs, { yPercent: 0, duration: 0.8, stagger: 0.08 }, '-=0.55')
  })

  // custom web fonts (Clash Display / General Sans) load asynchronously —
  // once they're ready, layout heights can shift, so recalculate every
  // ScrollTrigger's start/end positions to keep trigger points accurate
  if (document.fonts) {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }

  return ctx
}

/**
 * Row hover — the whole row "grows" (extra vertical padding), the name
 * shifts right, the book count + arrow fade in.
 * Padding targets are anchored to a cached base measurement (not relative
 * +=/-= deltas) so rapid hover in/out toggling never drifts the size.
 */
function getBasePadding(rowEl) {
  if (rowEl.dataset.basePad === undefined) {
    rowEl.dataset.basePad = parseFloat(getComputedStyle(rowEl).paddingTop)
  }
  return parseFloat(rowEl.dataset.basePad)
}

export function rowHoverIn({ rowEl, arrowEl, nameEl, countEl }) {
  const base = getBasePadding(rowEl)
  gsap.to(rowEl, {
    paddingTop: base + 16,
    paddingBottom: base + 16,
    duration: 0.45,
    ease: 'power3.out',
    overwrite: 'auto',
  })
  gsap.to(nameEl, { x: 12, duration: 0.35, ease: 'power3.out' })
  gsap.to(countEl, { opacity: 1, x: 0, duration: 0.35, ease: 'power3.out' })
  gsap.to(arrowEl, { opacity: 1, x: 0, duration: 0.35, ease: 'power3.out' })
}

export function rowHoverOut({ rowEl, arrowEl, nameEl, countEl }) {
  const base = getBasePadding(rowEl)
  gsap.to(rowEl, {
    paddingTop: base,
    paddingBottom: base,
    duration: 0.4,
    ease: 'power3.in',
    overwrite: 'auto',
  })
  gsap.to(nameEl, { x: 0, duration: 0.35, ease: 'power3.out' })
  gsap.to(countEl, { opacity: 0, x: -8, duration: 0.3, ease: 'power3.in' })
  gsap.to(arrowEl, { opacity: 0, x: -8, duration: 0.3, ease: 'power3.in' })
}