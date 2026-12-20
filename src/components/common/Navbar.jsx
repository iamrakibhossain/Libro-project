import { useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'
import NavLink from './NavLink'
import {
  initNavbarAnimation,
  fillButtonIn,
  fillButtonOut,
} from '../../animations/navbarAnimation'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Browse', href: '/browse' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const logoLetters = 'Libro'.split('')

function Navbar() {
  const middleRef = useRef(null)
  const linksRef = useRef(null)
  const linkItemsRef = useRef([])
  const letterRefs = useRef([])
  const fillRef = useRef(null)
  const loginTextRef = useRef(null)

  useLayoutEffect(() => {
    const fullWidth = linksRef.current.offsetWidth + 56

    const ctx = initNavbarAnimation({
      letterRefs: letterRefs.current,
      middleRef: middleRef.current,
      linkItemsRef: linkItemsRef.current,
      fullWidth,
    })

    return () => ctx.revert()
  }, [])

  return (
    <nav className="fixed top-4 left-0 w-full z-50 px-6 flex items-center justify-between">
      {/* Left: website name — letter-by-letter reveal */}
      <Link
        to="/"
        data-cursor="click"
        className="text-2xl font-heading2 font-medium md:text-3xl tracking-tight shrink-0 flex items-center overflow-hidden"
        style={{ perspective: 200 }}
      >
        {logoLetters.map((letter, i) => (
          <span
            key={i}
            ref={(el) => (letterRefs.current[i] = el)}
            className="inline-block text-ink"
          >
            {letter}
          </span>
        ))}
      </Link>

      {/* Middle: dot expands into nav links */}
      <div
        ref={middleRef}
        className="bg-cream border border-ink/50  flex items-center  justify-center overflow-hidden absolute left-1/2 -translate-x-1/2"
      >
        <div ref={linksRef} data-cursor="click" className="hidden font-text md:flex mt-1.5 items-center gap-8 whitespace-nowrap px-7">
          {navLinks.map((link, i) => (
            <div key={link.label} ref={(el) => (linkItemsRef.current[i] = el)}>
              <NavLink href={link.href} label={link.label} />
            </div>
          ))}
        </div>
      </div>

      {/* Right: login button — fill sweeps up on hover */}
      <Link
        to="/admin/login"
        data-cursor="click"
        onMouseEnter={() => fillButtonIn(fillRef.current, loginTextRef.current)}
        onMouseLeave={() => fillButtonOut(fillRef.current, loginTextRef.current)}
        className="relative overflow-hidden border border-ink/50 text-sm px-5 py-2.5 rounded-lg shrink-0"
      >
        <span ref={fillRef} className="absolute inset-0 bg-ink origin-bottom scale-y-0" />
        <span ref={loginTextRef} className=" font-heading relative z-10 text-ink">
          Login
        </span>
      </Link>
    </nav>
  )
}

export default Navbar