import { useRef, useLayoutEffect } from 'react'
import { initHeroAnimation } from '../../animations/heroAnimation'
import VanishInput from '../../animations/VanishInput'

const headingWords = ['Your', 'Campus', 'Library,', 'Reimagined']

function Hero() {
  const wordRefs = useRef([])
  const subtextRef = useRef(null)
  const searchRef = useRef(null)
  const floatRefs = useRef([])

  useLayoutEffect(() => {
    const ctx = initHeroAnimation({
      wordRefs: wordRefs.current,
      subtextRef: subtextRef.current,
      searchRef: searchRef.current,
      floatRefs: floatRefs.current,
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="relative bg-[#F8F8F8] min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24">
      {/* floating book shapes — decorative background */}
      <div
        ref={(el) => (floatRefs.current[0] = el)}
        className="absolute top-[20%] left-[10%] w-16 h-24 rounded-md bg-ink/5 rotate-[-12deg] hidden md:block"
      />
      <div
        ref={(el) => (floatRefs.current[1] = el)}
        className="absolute top-[65%] left-[16%] w-12 h-20 rounded-md bg-ink/5 rotate-[8deg] hidden md:block"
      />
      <div
        ref={(el) => (floatRefs.current[2] = el)}
        className="absolute top-[24%] right-[12%] w-14 h-22 rounded-md bg-ink/5 rotate-[10deg] hidden md:block"
      />
      <div
        ref={(el) => (floatRefs.current[3] = el)}
        className="absolute top-[60%] right-[8%] w-16 h-24 rounded-md bg-ink/5 rotate-[-8deg] hidden md:block"
      />

      {/* heading */}
      <h1
        className="relative font-heading font-medium text-ink text-4xl sm:text-5xl md:text-7xl text-center flex flex-wrap justify-center gap-x-4 gap-y-1"
        style={{ perspective: 400 }}
      >
        {headingWords.map((word, i) => (
          <span key={word} ref={(el) => (wordRefs.current[i] = el)} className="inline-block">
            {word}
          </span>
        ))}
      </h1>

      {/* subtext */}
      <p ref={subtextRef} className="relative mt-6 text-muted text-base md:text-lg text-center">
        Search, borrow, and manage your books — all in one place.
      </p>

      {/* search bar — text vanishes into particles on submit */}
      <div ref={searchRef} className="relative mt-10 w-full max-w-xl">
        <VanishInput
          placeholder="Search by title, author, ISBN..."
          onSubmit={(text) => console.log('Search:', text)}
          className="w-full"
          inputClassName="w-full bg-white text-ink placeholder:text-muted rounded-xl px-5 py-4 text-sm md:text-base outline-none border border-cream-border focus:ring-2 focus:ring-ink/10 transition-shadow"
        />
      </div>
    </section>
  )
}

export default Hero