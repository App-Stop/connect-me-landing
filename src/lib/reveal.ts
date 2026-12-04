import type { CSSProperties } from 'react'

export type RevealKind = 'up' | 'down' | 'left' | 'right' | 'zoom'
export type RevealProps = { 'data-reveal': RevealKind; style: CSSProperties }

/**
 * Spread onto an element to fade it in when it scrolls into view.
 * `delay` (ms) staggers siblings. Styles live in index.css, the observer in App.tsx.
 * Don't put it on an element that has its own Tailwind `transition-*` or `opacity-*` class.
 */
export function reveal(kind: RevealKind = 'up', delay = 0): RevealProps {
  return { 'data-reveal': kind, style: { ['--d' as string]: `${delay}ms` } }
}
