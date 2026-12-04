import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Waitlist from './sections/Waitlist'
import Intentions from './sections/Intentions'
import Comparison from './sections/Comparison'
import Features from './sections/Features'
import Testimonial from './sections/Testimonial'
import FinalCta from './sections/FinalCta'

const DESIGN_WIDTH = 1920
/**
 * Widest viewport the layout keeps growing with. Above this the design stays
 * at this size and is centred; section backgrounds still run edge to edge.
 */
const MAX_SCALED_WIDTH = 1600

function useDesignScale() {
  useEffect(() => {
    const update = () => {
      const w = document.documentElement.clientWidth
      const z = Math.min(w, MAX_SCALED_WIDTH) / DESIGN_WIDTH
      document.documentElement.style.setProperty('--z', String(z))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
}

/** Smooth (inertia) scrolling for wheel/trackpad. Touch keeps native scroll. */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 })
    return () => lenis.destroy()
  }, [])
}

/** Adds `.is-in` to every [data-reveal] element the first time it scrolls into view. */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useDesignScale()
  useSmoothScroll()
  useReveal()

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
