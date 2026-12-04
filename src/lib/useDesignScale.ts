import { useEffect } from 'react'

const DESIGN_WIDTH = 1920
/**
 * Widest viewport the layout keeps growing with. Above this the design stays
 * at this size and is centred; section backgrounds still run edge to edge.
 */
const MAX_SCALED_WIDTH = 1600

/** Sets --z (see index.css `.design-canvas`) so the 1920px Figma layout scales to the viewport. */
export default function useDesignScale() {
  useEffect(() => {
    const update = () => {
      const w = document.documentElement.clientWidth
      const z = Math.min(w, MAX_SCALED_WIDTH) / DESIGN_WIDTH
      document.documentElement.style.setProperty('--z', String(z))
    }
    update()
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('resize', update)
      document.documentElement.style.removeProperty('--z')
    }
  }, [])
}
