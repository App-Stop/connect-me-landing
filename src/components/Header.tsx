import { useState } from 'react'
import Logo from './Logo'
import JoinButton from './JoinButton'
import SectionLink from './SectionLink'
import { sectionLinks } from './nav'
import { reveal } from '../lib/reveal'

const navLinks = [
  { label: 'Waitlist Perks', href: sectionLinks.perks },
  { label: 'Why ConnectMe', href: sectionLinks.why },
  { label: 'Features', href: sectionLinks.features },
  { label: 'Safety', href: sectionLinks.safety },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-30" {...reveal('down')}>
      <div
        className="mx-auto flex max-w-[1920px] items-center justify-between bg-black/[0.01] px-5 pb-4 pt-4 backdrop-blur-0 sm:px-8 lg:px-[160px] lg:pb-10 lg:pt-5"
      >
        <Logo className="h-10 lg:h-[54px]" />

        <nav className="hidden items-center gap-[80px] lg:flex">
          {navLinks.map((l) => (
            <SectionLink
              key={l.label}
              hash={l.href}
              className="relative whitespace-nowrap text-[20px] leading-[1.2] text-white transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:text-accent hover:after:scale-x-100"
            >
              {l.label}
            </SectionLink>
          ))}
        </nav>

        <JoinButton storeIcons className="hidden lg:inline-flex" />

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 lg:hidden"
        >
          <span className="relative block h-3.5 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </div>

      {open && (
        <div className="mx-5 rounded-3xl border border-white/10 bg-[#1a0c0c]/95 p-6 backdrop-blur-md sm:mx-8 lg:hidden">
          <nav className="flex flex-col gap-5">
            {navLinks.map((l) => (
              <SectionLink key={l.label} hash={l.href} onClick={() => setOpen(false)} className="text-lg text-white">
                {l.label}
              </SectionLink>
            ))}
          </nav>
          <JoinButton storeIcons className="mt-6 w-full" />
        </div>
      )}
    </header>
  )
}
