import { useLayoutEffect, useRef, useState } from 'react'

type Props = {
  /** design width / height of the artwork in px */
  w: number
  h: number
  className?: string
  children: React.ReactNode
}

/**
 * Renders a fixed-size Figma artwork (absolute-positioned layers) and scales it
 * down to the width of its parent on small screens. On desktop the parent is
 * at least `w` wide so the scale stays 1.
 */
export default function Scaled({ w, h, className = '', children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    // offsetWidth is in CSS px of the (possibly zoomed) canvas
    const update = () => setScale(Math.min(1, el.offsetWidth / w))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [w])

  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ maxWidth: w, height: h * scale }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: w, height: h, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
