import { useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'
import { initCTAAnimation, ctaButtonHoverIn, ctaButtonHoverOut } from '../../animations/ctaAnimation'

const headingWords = ['Join', 'the', 'library', 'today']

function CTA() {
  const sectionRef = useRef(null)
  const eyebrowRef = useRef(null)
  const headingWordRefs = useRef([])
  const subtextRef = useRef(null)
  const buttonRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = initCTAAnimation({
      sectionRef: sectionRef.current,
      eyebrowRef: eyebrowRef.current,
      headingWordRefs: headingWordRefs.current,
      subtextRef: subtextRef.current,
      buttonRef: buttonRef.current,
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-ink px-6 py-24 md:py-32 overflow-hidden">
      {/* subtle decorative corner accents, echoes Hero's floating shapes */}
      <div className="absolute top-[-4rem] right-[-4rem] w-64 h-64 rounded-full bg-cream/5 hidden md:block" />
      <div className="absolute bottom-[-5rem] left-[-3rem] w-56 h-56 rounded-full bg-cream/5 hidden md:block" />

      <div className="relative mx-auto max-w-3xl text-center">
        <p ref={eyebrowRef} className="mb-4 text-xs uppercase tracking-[0.2em] text-cream/60">
          ( Ready when you are )
        </p>

        <h2 className="font-heading mb-6 flex flex-wrap justify-center gap-x-3 text-4xl md:text-6xl font-medium text-cream">
          {headingWords.map((word, i) => (
            <span key={word} className="overflow-hidden inline-block">
              <span ref={(el) => (headingWordRefs.current[i] = el)} className="inline-block">
                {word}
              </span>
            </span>
          ))}
        </h2>

        <p ref={subtextRef} className="mx-auto mb-10 max-w-md text-cream/70 text-base md:text-lg">
          Create your free account to browse the catalog, borrow books, and track due dates — all in one place.
        </p>

        <Link
          ref={buttonRef}
          to="/register"
          data-cursor="click"
          onMouseEnter={() => ctaButtonHoverIn(buttonRef.current)}
          onMouseLeave={() => ctaButtonHoverOut(buttonRef.current)}
          className="inline-block bg-cream text-ink font-heading font-medium text-sm md:text-base px-8 py-4 rounded-lg"
        >
          Get your library card &rarr;
        </Link>
      </div>
    </section>
  )
}

export default CTA