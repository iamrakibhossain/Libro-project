import { useState } from 'react'
import { Link } from 'react-router-dom'

function BookCard({ book, cardRef, coverRef, underlineRef }) {
  const [imgError, setImgError] = useState(false)
  const showImage = book.coverUrl && !imgError

  return (
    <Link
      to={`/book/${book.id}`}
      ref={cardRef}
      data-cursor="view"
      className="block rounded-2xl cursor-pointer"
      style={{ boxShadow: '0 8px 20px -8px rgba(17,17,17,0.12)' }}
    >
      <div className="relative aspect-2/3 rounded-t-xl overflow-hidden">
        {book.isNew && (
          <span className="absolute top-3 right-3 z-10 bg-ink text-cream text-[10px] tracking-wide uppercase px-2.5 py-1 rounded-full">
            New
          </span>
        )}
        <div
          ref={coverRef}
          className={`absolute inset-x-0 -top-6 -bottom-6 bg-linear-to-br ${book.gradient} flex items-center justify-center`}
        >
          {showImage ? (
            <img
              src={book.coverUrl}
              alt={`${book.title} cover`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <span className="font-heading text-cream/90 text-base text-center px-4 leading-snug">
              {book.title}
            </span>
          )}
        </div>
      </div>

      <div className="pt-1.5 pb-3 pl-4">
        <h3 className="font-heading font-medium text-ink text-base md:text-lg truncate">
          {book.title}
        </h3>
        <span
          ref={underlineRef}
          className="block h-px bg-ink/30 w-full origin-left mb-1.5"
        />
        <p className="text-muted text-sm truncate">{book.author}</p>
      </div>
    </Link>
  )
}

export default BookCard