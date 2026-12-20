import { useRef, useState, useCallback, useEffect } from 'react'

/**
 * A text input where the typed value disintegrates with a right-to-left
 * sweep — pixels not yet reached by the sweep stay frozen in place,
 * pixels the sweep has passed jitter, shrink, and vanish.
 */
function VanishInput({ placeholder, onSubmit, className = '', inputClassName = '' }) {
  const canvasRef = useRef(null)
  const inputRef = useRef(null)
  const particlesRef = useRef([])
  const animationRef = useRef(null)
  const canvasSizeRef = useRef({ w: 0, h: 0 })
  const textEndRef = useRef(0)

  const [value, setValue] = useState('')
  const [animating, setAnimating] = useState(false)

  // Draws the current text onto the canvas and samples it into particles.
  const buildParticles = useCallback(() => {
    const input = inputRef.current
    const canvas = canvasRef.current
    if (!input || !canvas) return

    const width = input.offsetWidth
    const height = input.offsetHeight
    const scale = 2

    canvas.width = width * scale
    canvas.height = height * scale
    canvasSizeRef.current = { w: canvas.width, h: canvas.height }

    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const styles = getComputedStyle(input)
    const fontSize = parseFloat(styles.fontSize) * scale
    ctx.font = `${fontSize}px ${styles.fontFamily}`
    ctx.fillStyle = '#111111'
    ctx.textBaseline = 'middle'

    const paddingLeft = parseFloat(styles.paddingLeft) * scale
    ctx.fillText(value, paddingLeft, canvas.height / 2)

    // sweep should start right at the text's edge, not the whole input's width
    const textWidth = ctx.measureText(value).width
    textEndRef.current = paddingLeft + textWidth + 6

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const pixels = imageData.data
    const particles = []

    // sample densely for a smoother, less blocky dust cloud
    for (let y = 0; y < canvas.height; y += 1) {
      for (let x = 0; x < canvas.width; x += 1) {
        const idx = (y * canvas.width + x) * 4
        const alpha = pixels[idx + 3]
        if (alpha > 0) {
          particles.push({
            x,
            y,
            r: pixels[idx],
            g: pixels[idx + 1],
            b: pixels[idx + 2],
            alpha: alpha / 255,
            size: 1.6,
            // particles drift LEFT — same direction as the sweep, like a
            // snake's tail following its head, not flying off to the right
            speed: -(0.1 + Math.random() * 0.7),
            drift: (Math.random() - 0.5) * 1,
          })
        }
      }
    }

    particlesRef.current = particles
  }, [value])

  // Sweeps a boundary from right (text edge) to left.
  // Particles to the right of the boundary drift into a soft dust cloud
  // and fade out; particles to the left stay frozen in place.
  const animate = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const { w: canvasWidth, h: canvasHeight } = canvasSizeRef.current

    const step = (pos) => {
      ctx.clearRect(pos, 0, Math.max(canvasWidth - pos, 0), canvasHeight)

      const remaining = []
      particlesRef.current.forEach((p) => {
        if (p.x < pos) {
          // sweep hasn't reached this pixel yet — leave it frozen in place
          remaining.push(p)
          return
        }
        if (p.alpha <= 0.02 || p.size <= 0) return // fully vanished

        // each particle drifts a little at its own slow speed, with a touch
        // of jitter — dissolves close to where it started, right at the
        // sweep boundary, rather than flying away
        p.x += p.speed + (Math.random() - 0.5) * 0.3
        p.y += p.drift + (Math.random() - 0.5) * 0.3
        p.alpha *= 0.93
        p.size += 0.008

        remaining.push(p)

        if (p.x > pos) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${p.alpha})`
          ctx.fill()
        }
      })

      particlesRef.current = remaining

      if (remaining.length > 0) {
        animationRef.current = requestAnimationFrame(() => step(pos - 10))
      } else {
        setAnimating(false)
        setValue('')
        ctx.clearRect(0, 0, canvasWidth, canvasHeight)
      }
    }

    step(textEndRef.current)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (animating || !value.trim()) return

    buildParticles()
    setAnimating(true)
    onSubmit?.(value)
    animate()
  }

  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => !animating && setValue(e.target.value)}
        className={`${inputClassName} ${animating ? 'text-transparent' : ''}`}
        disabled={animating}
      />
    </form>
  )
}

export default VanishInput