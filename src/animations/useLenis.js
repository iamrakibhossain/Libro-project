import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Sets up Lenis smooth scroll for the whole app and syncs it with
 * GSAP's ScrollTrigger so scroll-triggered section animations stay
 * in perfect sync with the smoothed scroll position.
 */
export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => 1 - Math.pow(2, -10 * t),
      wheelMultiplier: 1.5,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    // named reference — must be the SAME function passed to both
    // add() and remove(), or the ticker callback never actually
    // gets removed on cleanup (this was the bug: an anonymous arrow
    // function was added, but `lenis.raf` — a different reference —
    // was passed to remove(), so it silently did nothing)
    const raf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Section positions get calculated on mount, but async content (custom
    // fonts swapping in, etc.) can change the page's total height afterward,
    // leaving every ScrollTrigger start/end stale. Note: we deliberately do
    // NOT watch document.body with a ResizeObserver here — BookStack's pinned
    // section already has its own scoped ResizeObserver on its wrapper, and a
    // second one on the whole body would race against it every time the pin
    // spacer's height updates, causing other sections' (e.g. Categories)
    // trigger positions to be calculated mid-flux. Instead: refresh once
    // fonts are ready, on resize, and once via a short delay that gives every
    // section (including pinned ones) time to fully register.
    const refresh = () => ScrollTrigger.refresh()

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh)
    }
    window.addEventListener('resize', refresh)
    const settleTimer = setTimeout(refresh, 300)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(raf)
      window.removeEventListener('resize', refresh)
      clearTimeout(settleTimer)
    }
  }, [])
}