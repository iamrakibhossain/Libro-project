import { useRef, useLayoutEffect } from 'react'
import { initMarquee } from '../../animations/marqueeAnimation'

const categories = [
  'NEW ARRIVALS', 'FICTION', 'SCIENCE', 'HISTORY',
  'BIOGRAPHY', 'POETRY', 'TECHNOLOGY', 'PHILOSOPHY',
]

function MarqueeContent() {
  return (
    <div className="flex items-center shrink-0">
      {categories.map((c, i) => (
        <span key={i} className="flex items-center shrink-0">
          <span className="font-heading font-medium text-3xl md:text-5xl text-ink/90 px-6 whitespace-nowrap">
            {c}
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-ink/30 shrink-0" />
        </span>
      ))}
    </div>
  )
}

function Marquee() {
  const trackRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = initMarquee(trackRef.current)
    return () => ctx.revert()
  }, [])

  return (
    <section className="bg-cream py-8 overflow-hidden">
      <div ref={trackRef} className="flex w-max">
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </section>
  )
}

export default Marquee