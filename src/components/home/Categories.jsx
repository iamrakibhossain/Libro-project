import { useRef, useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { initCategoriesAnimation, rowHoverIn, rowHoverOut } from '../../animations/categoriesAnimation'

const categories = [
  { index: '01', name: 'Fiction', count: 214 },
  { index: '02', name: 'Science', count: 132 },
  { index: '03', name: 'History', count: 98 },
  { index: '04', name: 'Biography', count: 76 },
  { index: '05', name: 'Poetry', count: 54 },
  { index: '06', name: 'Technology', count: 121 },
]

const headingWords = ['Browse', 'by', 'category']

function CategoryRow({ name, count, rowRef, nameRef, onSelect }) {
  const arrowRef = useRef(null)
  const countRef = useRef(null)
  const localNameRef = useRef(null)
  const localRowRef = useRef(null)

  // rowRef / nameRef (from the parent) are callback functions used to collect
  // this row's elements into the parent's arrays for the scroll-in reveal.
  // We also need our OWN refs here (with a real .current) for the hover
  // animation — a callback function has no .current, which was the bug.
  const setNameRef = (el) => {
    localNameRef.current = el
    nameRef(el)
  }
  const setRowRef = (el) => {
    localRowRef.current = el
    rowRef(el)
  }

  const refs = () => ({
    rowEl: localRowRef.current,
    arrowEl: arrowRef.current,
    nameEl: localNameRef.current,
    countEl: countRef.current,
  })

  return (
    <div
      ref={setRowRef}
      data-cursor="view"
      role="button"
      tabIndex={0}
      onClick={() => onSelect(name)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(name)}
      onMouseEnter={() => rowHoverIn(refs())}
      onMouseLeave={() => rowHoverOut(refs())}
      className="group relative flex cursor-pointer items-center justify-between border-b border-cream-border py-6 md:py-8"
    >
      <div className="flex items-baseline gap-6">
        <span className="overflow-hidden inline-block pr-4 pb-1">
          <span
            ref={setNameRef}
            className="font-heading inline-block text-5xl md:text-5xl font-medium text-ink tracking-tight"
          >
            {name}
          </span>
        </span>
      </div>

      <div className="flex items-center gap-6">
        <span ref={countRef} className="-translate-x-2 text-xs text-muted opacity-0">
          {count} books
        </span>
        <span ref={arrowRef} className="-translate-x-2 text-ink opacity-0">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </div>
  )
}

function Categories() {
  const navigate = useNavigate()
  const sectionRef = useRef(null)
  const eyebrowRef = useRef(null)
  const headingWordRefs = useRef([])
  const rowRefs = useRef([])
  const nameRefs = useRef([])

  const goToCategory = (name) => {
    navigate(`/browse?category=${encodeURIComponent(name)}`)
  }

  useLayoutEffect(() => {
    const ctx = initCategoriesAnimation({
      sectionRef: sectionRef.current,
      eyebrowRef: eyebrowRef.current,
      headingWordRefs: headingWordRefs.current,
      rowRefs: rowRefs.current,
      nameRefs: nameRefs.current,
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-cream px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <p ref={eyebrowRef} className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">
          ( Explore the shelves )
        </p>

        <h2 className="font-heading mb-12 flex flex-wrap gap-x-3 text-3xl md:text-4xl font-medium text-ink">
          {headingWords.map((word, i) => (
            <span key={word} className="overflow-hidden inline-block pb-1">
              <span ref={(el) => (headingWordRefs.current[i] = el)} className="inline-block">
                {word}
              </span>
            </span>
          ))}
        </h2>

        <div>
          {categories.map((cat, i) => (
            <CategoryRow
              key={cat.name}
              name={cat.name}
              count={cat.count}
              rowRef={(el) => (rowRefs.current[i] = el)}
              nameRef={(el) => (nameRefs.current[i] = el)}
              onSelect={goToCategory}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories