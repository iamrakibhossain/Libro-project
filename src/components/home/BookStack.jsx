import { useRef, useLayoutEffect } from 'react'
import { initBookStackAnimation } from '../../animations/bookStackAnimation'

const books = [
  {
    label: 'Book of the Week',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    description:
      'A lone astronaut must save humanity from extinction, armed with nothing but his ingenuity and unconventional problem-solving skills.',
    gradient: 'from-ink via-[#3a3a38] to-[#6B6B68]',
  },
  {
    label: 'Book of the Month',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    description:
      'Between life and death there is a library, and within that library, the shelves go on forever — every book a chance to try another life.',
    gradient: 'from-[#2b2b29] via-ink to-[#55534c]',
  },
  {
    label: 'Book of the Year',
    title: 'Fourth Wing',
    author: 'Rebecca Yarros',
    description:
      'Twenty-year-old Violet Sorrengail was supposed to enter the Scribe Quadrant, but a war demands dragon riders instead.',
    gradient: 'from-[#403f3b] via-[#221f1c] to-ink',
  },
]

function BookCard({ book, innerRef, coverRef, curtainRef }) {
  return (
    <div
      ref={innerRef}
      className="absolute inset-x-4 sm:inset-x-6 md:inset-x-16 inset-y-6 bg-cream rounded-2xl shadow-2xl shadow-ink/20 border border-cream-border/40 overflow-hidden grid md:grid-cols-2 gap-6 md:gap-16 items-center px-6 md:px-14 py-10 md:py-16"
    >
      {/* cover — height-driven so it can never outgrow the card, width follows the 2:3 ratio */}
      <div className="relative mx-auto md:mx-0 h-[42vh] sm:h-[50vh] md:h-[62vh] max-h-140 aspect-[2/3]]">
        <div className="relative w-full h-full rounded-2xl overflow-hidden">
          <div
            ref={coverRef}
              className={`absolute inset-0 bg-linear-to-br ${book.gradient} flex items-center justify-center`}
              style={{ willChange: 'filter, transform' }}
          >
            <span className="font-heading text-cream/90 text-lg md:text-xl text-center px-6 leading-snug">
              {book.title}
            </span>
          </div>

          {/* curtain panel — wipes away as this card becomes the active one */}
          <div ref={curtainRef} className="absolute inset-0 bg-ink" />
        </div>
      </div>

      <div className="min-w-0">
        <p className="text-xs md:text-sm tracking-[0.2em] text-muted uppercase mb-3 md:mb-4">
          {book.label}
        </p>
        <h2 className="font-heading font-medium text-ink text-2xl sm:text-3xl md:text-5xl mb-3 md:mb-5 leading-[1.15]">
          {book.title}
        </h2>
        <p className="text-muted text-sm md:text-lg mb-3 md:mb-4">by {book.author}</p>
        <p className="text-muted text-sm md:text-base leading-relaxed mb-5 md:mb-7 max-w-md">
          {book.description}
        </p>
        <button className="bg-ink text-cream text-sm px-6 md:px-7 py-3 md:py-3.5 rounded-lg hover:scale-[1.03] active:scale-[0.98] transition-transform">
          Reserve now
        </button>
      </div>
    </div>
  )
}

function BookStack() {
  const wrapperRef = useRef(null)
  const cardRefs = useRef([])
  const coverRefs = useRef([])
  const curtainRefs = useRef([])

  useLayoutEffect(() => {
    // Create the pin ScrollTrigger immediately (synchronously), same as
    // every other section — deferring this behind document.fonts.ready
    // used to delay the pin-spacer's insertion into the DOM, which threw
    // off every other section's (e.g. Categories) initial ScrollTrigger
    // start/end calculations since they run synchronously and expect
    // BookStack's spacer to already be there.
    //
    // The original font-reflow concern (yPercent baked in against
    // fallback-font layout) is already handled by `refreshInit:
    // applyInitialStates` inside initBookStackAnimation, which re-applies
    // the correct positions on every refresh — including the global
    // document.fonts.ready refresh already registered in main.jsx.
    const ctx = initBookStackAnimation({
      wrapperRef: wrapperRef.current,
      cardRefs: cardRefs.current,
      coverRefs: coverRefs.current,
      curtainRefs: curtainRefs.current,
    })

    return () => ctx.revert()
  }, [])

  return (
    <section ref={wrapperRef} className="relative h-screen w-full overflow-hidden bg-cream-alt">
      {books.map((book, i) => (
        <BookCard
          key={book.title}
          book={book}
          innerRef={(el) => (cardRefs.current[i] = el)}
          coverRef={(el) => (coverRefs.current[i] = el)}
          curtainRef={(el) => (curtainRefs.current[i] = el)}
        />
      ))}
    </section>
  )
}

export default BookStack