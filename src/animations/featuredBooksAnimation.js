import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Entrance: each row reveals on its own — ScrollTrigger.batch() gives every
 * card its own trigger point, but groups cards that cross the threshold
 * within the same short window into a single stagger call. Since a whole
 * row enters the viewport at nearly the same scroll position, this reads
 * as "row 1 animates in, then row 2 animates in" rather than the entire
 * grid firing together off one section-level trigger.
 *
 * start is intentionally late ('top 88%' — the grid has to be almost
 * fully in view) so it doesn't fire right as Book Stack's pin releases,
 * which read as a jolt when the two events landed too close together.
 */
export function initFeaturedBooksScrollAnimation({ cardRefs, underlineRefs }) {
  const ctx = gsap.context(() => {
    gsap.set(cardRefs, { y: 40, opacity: 0 })
    gsap.set(underlineRefs, { scaleX: 0, transformOrigin: 'left center' })

    ScrollTrigger.batch(cardRefs, {
      start: 'top 88%',
      interval: 0.1,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.08,
        })
      },
    })
  })

  return ctx
}

/**
 * Continuous scroll-linked parallax: as the whole section scrolls through
 * the viewport, each cover drifts up or down at a small offset — direction
 * alternates by column for a subtle wave feel.
 *
 * PERFORMANCE NOTE: this used to create one ScrollTrigger per cover (8
 * total). Since Lenis calls ScrollTrigger.update() on every scroll frame,
 * and that recalculates every active trigger, having 8 redundant triggers
 * here (on top of Book Stack's pin and the entrance batch) added up to
 * real per-frame overhead — which is what was making scroll feel heavy.
 * This is now ONE ScrollTrigger driving all 8 covers via gsap.quickSetter,
 * which is built for exactly this kind of repeated-per-frame write.
 */
export function initFeaturedBooksParallax({ sectionRef, coverRefs, columns }) {
  const ctx = gsap.context(() => {
    const setters = coverRefs.map((cover) => gsap.quickSetter(cover, 'y', 'px'))
    const factors = coverRefs.map((_, i) => ((i % columns) % 2 === 0 ? -20 : 20))

    ScrollTrigger.create({
      trigger: sectionRef,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const travel = (self.progress - 0.5) * 2
        setters.forEach((setter, i) => setter(travel * factors[i]))
      },
    })
  })

  return ctx
}

/**
 * Per-card hover: cover tilts + scales up, shadow deepens, and the title
 * underline sweeps in from the left. Driven by GSAP (not CSS transitions)
 * so it stays consistent with the rest of the site's animation language
 * and so the tilt direction can vary per card for an organic feel.
 */
export function attachFeaturedBookHover({ coverRef, cardRef, underlineRef, tiltDeg }) {
  const enter = () => {
    gsap.to(coverRef, { scale: 1.06, rotation: tiltDeg, duration: 0.4, ease: 'power2.out' })
    gsap.to(cardRef, { boxShadow: '0 24px 48px -12px rgba(17,17,17,0.25)', duration: 0.4, ease: 'power2.out' })
    gsap.to(underlineRef, { scaleX: 1, duration: 0.35, ease: 'power2.out' })
  }

  const leave = () => {
    gsap.to(coverRef, { scale: 1, rotation: 0, duration: 0.4, ease: 'power2.out' })
    gsap.to(cardRef, { boxShadow: '0 8px 20px -8px rgba(17,17,17,0.12)', duration: 0.4, ease: 'power2.out' })
    gsap.to(underlineRef, { scaleX: 0, duration: 0.35, ease: 'power2.out' })
  }

  cardRef.addEventListener('mouseenter', enter)
  cardRef.addEventListener('mouseleave', leave)

  return () => {
    cardRef.removeEventListener('mouseenter', enter)
    cardRef.removeEventListener('mouseleave', leave)
  }
}