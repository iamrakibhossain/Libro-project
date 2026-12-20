import { useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'
import { initRollLetters, rollTextIn, rollTextOut } from '../../animations/navbarAnimation'

function NavLink({ href, label }) {
  const topRefs = useRef([])
  const bottomRefs = useRef([])
  const letters = label.split('')

  useLayoutEffect(() => {
    initRollLetters(topRefs.current, bottomRefs.current)
  }, [])

  const handleEnter = () => rollTextIn(topRefs.current, bottomRefs.current)
  const handleLeave = () => rollTextOut(topRefs.current, bottomRefs.current)

  return (
    <Link
      to={href}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="relative inline-block overflow-hidden text-lg leading-none"
      style={{ height: '1em' }}
    >
      {/* top layer — visible by default, rolls up on hover */}
      <span className="flex">
        {letters.map((l, i) => (
          <span
            key={i}
            ref={(el) => (topRefs.current[i] = el)}
            className="inline-block text-ink/60"
          >
            {l === ' ' ? '\u00A0' : l}
          </span>
        ))}
      </span>

      {/* bottom layer — starts below, rolls into place on hover */}
      <span className="absolute inset-0 flex">
        {letters.map((l, i) => (
          <span
            key={i}
            ref={(el) => (bottomRefs.current[i] = el)}
            className="inline-block text-ink"
          >
            {l === ' ' ? '\u00A0' : l}
          </span>
        ))}
      </span>
    </Link>
  )
}

export default NavLink