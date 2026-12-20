import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from '../components/common/Navbar'
import { getBookById } from '../firebase/books'

function BookDetails() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [imgError, setImgError] = useState(false)
  const showImage = book?.coverUrl && !imgError

  useEffect(() => {
    setLoading(true)
    getBookById(id)
      .then(setBook)
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-cream text-ink">
        <Navbar />
        <div className="px-6 md:px-16 pt-32">
          <p className="text-muted text-sm">Loading...</p>
        </div>
      </div>
    )
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-cream text-ink">
        <Navbar />
        <div className="px-6 md:px-16 pt-32">
          <p className="text-muted">Book not found.</p>
          <Link to="/browse" data-cursor="click" className="underline text-sm mt-4 inline-block">
            &larr; Back to Browse
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      <section className="px-6 md:px-16 pt-32 pb-24 grid md:grid-cols-2 gap-12">
        <div
          className={`relative aspect-2/3 rounded-2xl overflow-hidden bg-linear-to-br ${book.gradient} flex items-center justify-center`}
        >
          {showImage ? (
            <img
              src={book.coverUrl}
              alt={`${book.title} cover`}
              onError={() => setImgError(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <span className="font-heading text-cream/90 text-2xl text-center px-6">
              {book.title}
            </span>
          )}
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] text-muted uppercase mb-3">{book.category}</p>
          <h1 className="font-heading font-medium text-4xl md:text-5xl mb-2">{book.title}</h1>
          <p className="text-muted text-lg mb-6">{book.author}</p>
          <p className="text-ink/80 leading-relaxed mb-8">{book.description}</p>

          <div className="flex gap-8 text-sm text-muted mb-8">
            <span>Published: {book.publishedYear}</span>
            <span>Available: {book.availableCopies} / {book.totalCopies}</span>
          </div>

          <button
            data-cursor="click"
            disabled={book.availableCopies === 0}
            className="bg-ink text-cream px-6 py-3 rounded-lg text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {book.availableCopies === 0 ? 'Currently Unavailable' : 'Issue / Borrow'}
          </button>
        </div>
      </section>
    </div>
  )
}

export default BookDetails