import { useState, useMemo, useRef, useEffect, useLayoutEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import BookCard from '../components/book/BookCard'
import { getAllBooks } from '../firebase/books'
import {
  initFeaturedBooksScrollAnimation,
  attachFeaturedBookHover,
} from '../animations/featuredBooksAnimation'

function BrowseBooks() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [books, setBooks] = useState([])
  const [loadingBooks, setLoadingBooks] = useState(true)
  const [search, setSearch] = useState('')
  // homepage-er Categories section theke "?category=Fiction" diye link kore
  // pathano hoy, tai URL theke initial value neya hocche
  const [category, setCategory] = useState(searchParams.get('category') || 'All')

  const cardRefs = useRef([])
  const coverRefs = useRef([])
  const underlineRefs = useRef([])

  useEffect(() => {
    getAllBooks()
      .then(setBooks)
      .finally(() => setLoadingBooks(false))
  }, [])

  const handleCategoryClick = (cat) => {
    setCategory(cat)
    // URL ta sync kore rakha hocche jate link share/back button thikthak kaj kore
    if (cat === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category: cat })
    }
  }

  const categories = useMemo(() => {
    const unique = new Set(books.map((b) => b.category))
    return ['All', ...unique]
  }, [books])

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesCategory = category === 'All' || book.category === category
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [books, search, category])

  useLayoutEffect(() => {
    let entranceCtx
    let cleanups = []
    let cancelled = false

    const setup = () => {
      if (cancelled) return

      entranceCtx = initFeaturedBooksScrollAnimation({
        cardRefs: cardRefs.current,
        underlineRefs: underlineRefs.current,
      })

      cleanups = cardRefs.current.map((card, i) =>
        attachFeaturedBookHover({
          cardRef: card,
          coverRef: coverRefs.current[i],
          underlineRef: underlineRefs.current[i],
          tiltDeg: i % 2 === 0 ? -2 : 2,
        })
      )
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(setup)
    } else {
      setup()
    }

    return () => {
      cancelled = true
      if (entranceCtx) entranceCtx.revert()
      cleanups.forEach((fn) => fn())
    }
  }, [filteredBooks])

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      <section className="px-6 md:px-16 pt-32 pb-10">
        <h1 className="font-heading font-medium text-4xl md:text-5xl mb-8">Browse Books</h1>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title, author..."
          className="w-full max-w-xl border border-cream-border rounded-full px-5 py-3 text-sm bg-cream-alt2 outline-none"
        />

        <div className="flex flex-wrap gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              data-cursor="click"
              onClick={() => handleCategoryClick(cat)}
              className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
                category === cat
                  ? 'bg-ink text-cream border-ink'
                  : 'border-cream-border text-muted'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-16 pb-24">
        {loadingBooks ? (
          <p className="text-muted text-sm">Loading books...</p>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {filteredBooks.map((book, i) => (
                <BookCard
                  key={book.id}
                  book={book}
                  cardRef={(el) => (cardRefs.current[i] = el)}
                  coverRef={(el) => (coverRefs.current[i] = el)}
                  underlineRef={(el) => (underlineRefs.current[i] = el)}
                />
              ))}
            </div>
            {filteredBooks.length === 0 && (
              <p className="text-muted text-sm mt-10">No books found.</p>
            )}
          </>
        )}
      </section>
    </div>
  )
}

export default BrowseBooks