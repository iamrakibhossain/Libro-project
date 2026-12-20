import { useLayoutEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import Hero from '../components/home/Hero'
import Marquee from '../components/home/Marquee'
import BookStack from '../components/home/BookStack'
import FeaturedBooks from '../components/home/FeaturedBooks'
import Categories from '../components/home/Categories'
import CTA from '../components/home/CTA'

function Home() {
  useLayoutEffect(() => {
    // shobkota child-section (BookStack er pin-spacer shoho) mount hoye
    // jawar por ekta final refresh — eta na dile Categories/CTA'r trigger
    // point BookStack er pin height account na kore e calculate hoye jete pare
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <Hero />
      <Marquee />
      <BookStack />
      <FeaturedBooks />
      <Categories />
      <CTA />
      <Footer />
    </div>
  )
}

export default Home