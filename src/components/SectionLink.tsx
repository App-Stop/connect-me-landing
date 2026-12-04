import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

type Props = { hash: string; className?: string; onClick?: () => void; children: ReactNode }

/**
 * Link to a landing-page section. On the home page it is a plain #anchor (Lenis smooth-scrolls it);
 * on any other page it navigates home first (/#section).
 */
export default function SectionLink({ hash, className, onClick, children }: Props) {
  const { pathname } = useLocation()
  if (pathname === '/') {
    return (
      <a href={hash} className={className} onClick={onClick}>
        {children}
      </a>
    )
  }
  return (
    <Link to={`/${hash}`} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
