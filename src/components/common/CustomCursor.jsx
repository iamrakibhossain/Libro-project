import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const DOT_COUNT = 8

function CustomCursor() {
  const dotsRef = useRef([])
  const textRef = useRef(null)
  const baseRadii = useRef(
    Array.from({ length: DOT_COUNT }).map((_, i) => 10 - i * 0.7)
  )

  useEffect(() => {
    const xSetters = dotsRef.current.map((dot, i) =>
      gsap.quickTo(dot, 'cx', { duration: 0.15 + i * 0.03, ease: 'power3' })
    )
    const ySetters = dotsRef.current.map((dot, i) =>
      gsap.quickTo(dot, 'cy', { duration: 0.15 + i * 0.03, ease: 'power3' })
    )

    const handleMouseMove = (e) => {
      xSetters.forEach((setX) => setX(e.clientX))
      ySetters.forEach((setY) => setY(e.clientY))

      if (textRef.current) {
        textRef.current.setAttribute('x', e.clientX)
        textRef.current.setAttribute('y', e.clientY)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor]')
      if (!target) return

      const type = target.dataset.cursor
      const enlargedScale = type === 'click' ? 2.8 : 3

      dotsRef.current.forEach((dot, i) => {
        gsap.to(dot, { attr: { r: baseRadii.current[i] * enlargedScale }, duration: 0.3 })
      })

      // only the "view" type shows text — "click" (buttons) just enlarges the circle
      if (type === 'view') {
        textRef.current.textContent = 'View'
        gsap.to(textRef.current, { opacity: 1, duration: 0.2 })
      } else {
        gsap.to(textRef.current, { opacity: 0, duration: 0.15 })
      }
    }

    const handleMouseOut = (e) => {
      const target = e.target.closest('[data-cursor]')
      if (!target) return

      const related = e.relatedTarget
      if (related && target.contains(related)) return

      dotsRef.current.forEach((dot, i) => {
        gsap.to(dot, { attr: { r: baseRadii.current[i] }, duration: 0.3 })
      })

      gsap.to(textRef.current, { opacity: 0, duration: 0.15 })
    }

    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
    }
  }, [])

  useEffect(() => {
    const resetCursor = () => {
      dotsRef.current.forEach((dot, i) => {
        gsap.to(dot, { attr: { r: baseRadii.current[i] }, duration: 0.2 })
      })
      gsap.to(textRef.current, { opacity: 0, duration: 0.1 })
    }

    window.addEventListener('wheel', resetCursor, { passive: true })
    return () => window.removeEventListener('wheel', resetCursor)
  }, [])

  return (
    <svg
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
        mixBlendMode: 'difference',
      }}
    >
      <defs>
        <filter id="goo" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 35 -15"
            result="goo"
          />
        </filter>
      </defs>

      <g filter="url(#goo)">
        {Array.from({ length: DOT_COUNT }).map((_, i) => (
          <circle
            key={i}
            ref={(el) => (dotsRef.current[i] = el)}
            cx="100"
            cy="100"
            r={baseRadii.current[i]}
            fill="#ffffff"
          />
        ))}
      </g>

      <text
        ref={textRef}
        x="100"
        y="100"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#000000"
        fontSize="12"
        opacity="0"
        style={{ fontFamily: 'sans-serif', fontWeight: 500 }}
      >
        View
      </text>
    </svg>
  )
}

export default CustomCursor