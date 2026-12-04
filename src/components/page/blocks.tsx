import type { ReactNode } from 'react'

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-14 scroll-mt-24 first:mt-6">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function Callout({ children }: { children: ReactNode }) {
  return <div className="mt-6 rounded-3xl border border-accent/35 bg-accent/10 px-7 py-6 [&_p]:mt-0 [&_p+p]:mt-2.5">{children}</div>
}

export function Cards({ children }: { children: ReactNode }) {
  return <div className="mt-6 grid gap-5 sm:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">{children}</div>
}

export function Card({ icon, title, text, children }: { icon: ReactNode; title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-[28px] border border-white/10 bg-white/[0.04] p-7">
      <span className="mb-1.5 grid size-[52px] place-items-center rounded-2xl bg-brand-b text-white">{icon}</span>
      <h3 className="!mt-0">{title}</h3>
      {text && <p className="!mt-0 !text-base">{text}</p>}
      {children}
    </div>
  )
}

const iconProps = {
  viewBox: '0 0 24 24',
  className: 'size-[26px] fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round]',
  strokeWidth: 1.8,
  'aria-hidden': true,
} as const

export const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7 8 6 8-6" />
  </svg>
)

/** Link when the value has been filled in, otherwise the bracketed placeholder as plain text. */
export function ContactValue({ value, href }: { value: string; href: string }) {
  const filled = !value.trim().startsWith('[')
  return filled ? (
    <a href={href} className="!text-xl font-semibold !text-white !no-underline hover:!text-[#ff8585] break-words">
      {value}
    </a>
  ) : (
    <span className="text-xl font-semibold text-white/60">{value}</span>
  )
}
