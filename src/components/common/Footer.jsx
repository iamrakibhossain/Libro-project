import { useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  initFooterAnimation,
  footerLinkHoverIn,
  footerLinkHoverOut,
} from '../../animations/footerAnimation'

const logoLetters = 'Libro'.split('')

const columns = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Browse Books', href: '/browse' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Account',
    links: [
      { label: 'Login', href: '/admin/login' },
      { label: 'Register', href: '/register' },
      { label: 'My Dashboard', href: '/dashboard' },
    ],
  },
  {
    heading: 'Contact',
    links: [
      { label: 'hello@libro.edu', href: 'mailto:hello@libro.edu' },
      { label: '+880 1XXX-XXXXXX', href: 'tel:+8801000000000' },
      { label: 'Campus Library, Room 204', href: '#' },
    ],
  },
]

const socials = [
  {
    label: 'GitHub',
    href: '#',
    path: 'M9.356 1.85C5.05 1.85 1.57 5.356 1.57 9.694a7.84 7.84 0 0 0 5.324 7.44c.387.079.528-.168.528-.376 0-.182-.013-.805-.013-1.454-2.165.467-2.616-.935-2.616-.935-.349-.91-.864-1.143-.864-1.143-.71-.48.051-.48.051-.48.787.051 1.2.805 1.2.805.695 1.194 1.817.857 2.268.649.064-.507.27-.857.49-1.052-1.728-.182-3.545-.857-3.545-3.87 0-.857.31-1.558.8-2.104-.078-.195-.349-1 .077-2.078 0 0 .657-.208 2.14.805a7.5 7.5 0 0 1 1.946-.26c.657 0 1.328.092 1.946.26 1.483-1.013 2.14-.805 2.14-.805.426 1.078.155 1.883.078 2.078.502.546.799 1.247.799 2.104 0 3.013-1.818 3.675-3.558 3.87.284.247.528.714.528 1.454 0 1.052-.012 1.896-.012 2.156 0 .208.142.455.528.377a7.84 7.84 0 0 0 5.324-7.441c.013-4.338-3.48-7.844-7.773-7.844',
    viewBox: '0 0 19 19',
  },
  {
    label: 'X',
    href: '#',
    path: 'M1.893 1.98c.052.072 1.245 1.769 2.653 3.77l2.892 4.114c.183.261.333.48.333.486s-.068.089-.152.183l-.522.593-.765.867-3.597 4.087c-.375.426-.734.834-.798.905a1 1 0 0 0-.118.148c0 .01.236.017.664.017h.663l.729-.83c.4-.457.796-.906.879-.999a692 692 0 0 0 1.794-2.038c.034-.037.301-.34.594-.675l.551-.624.345-.392a7 7 0 0 1 .34-.374c.006 0 .93 1.306 2.052 2.903l2.084 2.965.045.063h2.275c1.87 0 2.273-.003 2.266-.021-.008-.02-1.098-1.572-3.894-5.547-2.013-2.862-2.28-3.246-2.273-3.266.008-.019.282-.332 2.085-2.38l2-2.274 1.567-1.782c.022-.028-.016-.03-.65-.03h-.674l-.3.342a871 871 0 0 1-1.782 2.025c-.067.075-.405.458-.75.852a100 100 0 0 1-.803.91c-.148.172-.299.344-.99 1.127-.304.343-.32.358-.345.327-.015-.019-.904-1.282-1.976-2.808L6.365 1.85H1.8z',
    viewBox: '0 0 19 19',
  },
]

function Footer() {
  const sectionRef = useRef(null)
  const logoRef = useRef(null)
  const columnRefs = useRef([])
  const bottomRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = initFooterAnimation({
      sectionRef: sectionRef.current,
      logoRef: logoRef.current,
      columnRefs: columnRefs.current,
      bottomRef: bottomRef.current,
    })
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={sectionRef} className="bg-cream-alt2 px-6 md:px-16 pt-20 pb-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 mb-16">
          {/* logo + tagline */}
          <div ref={logoRef} className="max-w-xs">
            <Link
              to="/"
              data-cursor="click"
              className="text-3xl font-heading2 font-medium tracking-tight text-ink inline-flex"
            >
              {logoLetters.map((letter, i) => (
                <span key={i}>{letter}</span>
              ))}
            </Link>
            <p className="mt-4 text-sm text-muted leading-relaxed">
              Your campus library, reimagined — browse, borrow, and manage books from one place.
            </p>

            {/* socials */}
            <div className="flex items-center gap-4 mt-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  data-cursor="click"
                  className="w-9 h-9 rounded-full border border-ink/20 flex items-center justify-center hover:bg-ink/10 transition-colors"
                >
                  <svg width="14" height="14" viewBox={social.viewBox} fill="none">
                    <path d={social.path} fill="#111111" fillRule="evenodd" clipRule="evenodd" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 md:gap-16">
            {columns.map((col, i) => (
              <div key={col.heading} ref={(el) => (columnRefs.current[i] = el)}>
                <p className="text-xs uppercase tracking-[0.2em] text-muted mb-5">{col.heading}</p>
                <ul className="space-y-3">
                  {col.links.map((link) => {
                    const isInternal = link.href.startsWith('/')
                    const linkProps = {
                      'data-cursor': 'click',
                      onMouseEnter: (e) => footerLinkHoverIn(e.currentTarget),
                      onMouseLeave: (e) => footerLinkHoverOut(e.currentTarget),
                      className: 'inline-block text-sm text-ink/70 hover:text-ink transition-colors',
                    }
                    return (
                      <li key={link.label}>
                        {isInternal ? (
                          <Link to={link.href} {...linkProps}>
                            {link.label}
                          </Link>
                        ) : (
                          <a href={link.href} {...linkProps}>
                            {link.label}
                          </a>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* bottom bar */}
        <div
          ref={bottomRef}
          className="pt-8 border-t border-ink/50 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs text-muted"
        >
          <p>&copy; {new Date().getFullYear()} Libro Library. All rights reserved.</p>
          <p>Built with React, GSAP &amp; Lenis</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer