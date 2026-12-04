import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import Waitlist from '../sections/Waitlist'
import Intentions from '../sections/Intentions'
import Comparison from '../sections/Comparison'
import Features from '../sections/Features'
import Testimonial from '../sections/Testimonial'
import FinalCta from '../sections/FinalCta'
import useReveal from '../lib/useReveal'
import useDesignScale from '../lib/useDesignScale'
import useSmoothScroll from '../lib/useSmoothScroll'

/** Arriving from another page with a #section in the URL (e.g. /#features): scroll to it. */
function useScrollToHash() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 120)
    return () => clearTimeout(t)
  }, [hash])
}

export default function Home() {
  useDesignScale()
  useSmoothScroll()
  useReveal()
  useScrollToHash()

  return (
    <div className="design-canvas">
      <div className="relative overflow-hidden">
        {/* Map texture behind the hero + waitlist (Figma: "Map" 1920x1387) */}
        <img
          src="/images/hero-map.webp"
          alt=""
          aria-hidden
          className="hero-map pointer-events-none absolute left-1/2 top-0 h-[700px] w-auto max-w-none -translate-x-1/2 object-cover lg:h-[1387px] lg:w-[1920px]"
        />
        <Header />
        <Hero />
        <Waitlist />
      </div>
      <main>
        <Intentions />
        <Comparison />
        <Features />
        <Testimonial />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
