import { Link } from 'react-router-dom'
import Logo from './Logo'
import SectionLink from './SectionLink'
import { icons } from '../assets/icons'
import { sectionLinks } from './nav'
import { reveal } from '../lib/reveal'

const links = [
  { label: 'Waitlist Perks', href: sectionLinks.perks },
  { label: 'Why Connect Me', href: sectionLinks.why },
  { label: 'Features', href: sectionLinks.features },
  { label: 'Safety', href: sectionLinks.safety },
]
// "Cookie Settings" is not built yet; it stays a placeholder.
const legal = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Child Safety', to: '/child-safety' },
  { label: 'Cookie Settings', to: '' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Delete Account', to: '/delete-account' },
]
const socials = [
  { name: 'Facebook', icon: icons.socialFacebook },
  { name: 'X', icon: icons.socialX },
  { name: 'Instagram', icon: icons.socialInstagram },
]

export default function Footer() {
  return (
    <footer className="bg-ink">
      <div
        {...reveal()}
        className="mx-auto max-w-[1920px] px-5 pb-10 pt-14 sm:px-8 lg:px-[160px] lg:pb-[60px] lg:pt-[80px]"
      >
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between lg:gap-0">
          <Logo className="h-10 lg:h-[54.43px]" />
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 lg:gap-[80px]">
            {links.map((l) => (
              <SectionLink key={l.label} hash={l.href} className="whitespace-nowrap text-base leading-[1.2] text-white transition-colors hover:text-accent lg:text-[20px]">
                {l.label}
              </SectionLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a key={s.name} href="#" aria-label={s.name} className="rounded-full transition-opacity hover:opacity-70">
                <img src={s.icon} alt="" className="size-9" />
              </a>
            ))}
          </div>
        </div>

        <div className="my-8 h-px bg-white/[0.07] lg:my-[50px]" />

        <div className="flex flex-col-reverse items-center gap-4 text-sm leading-[1.2] text-muted lg:flex-row lg:justify-between">
          <p>© 2026 Connect Me. All rights reserved.</p>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legal.map((l) =>
              l.to ? (
                <Link key={l.label} to={l.to} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              ) : (
                <a key={l.label} href="#" className="transition-colors hover:text-white">
                  {l.label}
                </a>
              ),
            )}
          </nav>
        </div>
      </div>
    </footer>
  )
}
