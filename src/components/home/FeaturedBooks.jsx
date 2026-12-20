import { useRef, useState, useEffect, useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  initFeaturedBooksScrollAnimation,
  initFeaturedBooksParallax,
  attachFeaturedBookHover,
} from '../../animations/featuredBooksAnimation'
import { getAllBooks } from '../../firebase/books'
import BookCard from '../book/BookCard'

const COLUMNS = 4

function FeaturedBooks() {
  const sectionRef = useRef(null)
  const cardRefs = useRef([])
  const coverRefs = useRef([])
  const underlineRefs = useRef([])
  const [books, setBooks] = useState([])

  useEffect(() => {
    getAllBooks().then(setBooks)
  }, [])

  // books Firestore theke async e ashe, tai animation setup ke books-er
  // upor depend korano hoyeche — nahole refs khali obosthay animation bahde
  useLayoutEffect(() => {
    if (books.length === 0) return

    let entranceCtx
    let parallaxCtx
    let cleanups = []
    let cancelled = false

    const setup = () => {
      if (cancelled) return

      entranceCtx = initFeaturedBooksScrollAnimation({
        cardRefs: cardRefs.current,
         underlineRefs: underlineRefs.current,
      })

      parallaxCtx = initFeaturedBooksParallax({
        sectionRef: sectionRef.current,
        coverRefs: coverRefs.current,
        columns: COLUMNS,
      })

      cleanups = cardRefs.current.map((card, i) =>
        attachFeaturedBookHover({
          cardRef: card,
          coverRef: coverRefs.current[i],
          underlineRef: underlineRefs.current[i],
          tiltDeg: i % 2 === 0 ? -2 : 2,
        })
      )

      // ei section-e shob book render hoy (height onek beshi change hoy),
      // tai niche-r Categories/CTA-r trigger point abar recalculate korte hobe
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(setup)
    } else {
      setup()
    }

    return () => {
      cancelled = true
      if (entranceCtx) entranceCtx.revert()
      if (parallaxCtx) parallaxCtx.revert()
      cleanups.forEach((fn) => fn())
    }
  }, [books])

  return (
    <section ref={sectionRef} className=" bg-cream-alt2 px-6 md:px-16 py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10 md:mb-14">
        <div>
          <p className="text-xs md:text-sm tracking-[0.2em] text-muted uppercase mb-3">Featured</p>
          <h2 className="font-heading font-medium text-ink text-3xl sm:text-4xl md:text-5xl">
            This Week's Picks
          </h2>
        </div>
        <Link to="/browse" data-cursor="click" className="text-sm text-ink underline underline-offset-4 hover:opacity-70 transition-opacity">
          View all &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {books.map((book, i) => (
          <BookCard
            key={book.id}
            book={book}
            cardRef={(el) => (cardRefs.current[i] = el)}
            coverRef={(el) => (coverRefs.current[i] = el)}
            underlineRef={(el) => (underlineRefs.current[i] = el)}
          />
        ))}
      </div>
    </section>
  )
}

export default FeaturedBooks