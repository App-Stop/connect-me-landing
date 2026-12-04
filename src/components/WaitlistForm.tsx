import type { RevealProps } from '../lib/reveal'

type Props = {
  /** "light" = hero (white inputs, red button), "glass" = final CTA (translucent inputs, white button) */
  tone: 'light' | 'glass'
  emailWidth: number
  reveal?: RevealProps
}

export default function WaitlistForm({ tone, emailWidth, reveal }: Props) {
  const input =
    tone === 'light'
      ? 'bg-snow text-ink placeholder:text-ink/50'
      : 'bg-white/20 border border-white/20 text-snow placeholder:text-snow/70'
  const button =
    tone === 'light'
      ? 'bg-brand-b text-snow text-[18px] lg:text-[20px] font-[590] px-8 hover:brightness-110'
      : 'bg-snow text-accent text-base font-bold lg:w-[240px] hover:bg-white'

  return (
    <form {...reveal} onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex flex-col gap-3 sm:shrink-0" style={{ ['--w' as string]: `${emailWidth}px` }}>
          <span className="text-base font-[590] leading-[1.2] text-snow">Email address</span>
          <input
            type="email"
            placeholder="you@example.com"
            className={`h-14 w-full rounded-[32px] pl-5 pr-4 text-base font-[510] outline-none ring-accent/60 focus:ring-2 lg:h-16 sm:w-[var(--w)] ${input}`}
          />
        </label>
        <label className="flex flex-col gap-3 sm:shrink-0">
          <span className="text-base font-[590] leading-[1.2] text-snow">City</span>
          <input
            type="text"
            placeholder="Texas, US"
            className={`h-14 w-full rounded-[32px] pl-5 pr-4 text-base font-[510] outline-none ring-accent/60 focus:ring-2 lg:h-16 sm:w-[160px] ${input}`}
          />
        </label>
        <button
          type="submit"
          className={`mt-2 h-14 shrink-0 rounded-[32px] btn-lift leading-[1.2] sm:mt-0 lg:h-16 ${button}`}
        >
          Join the waitlist
        </button>
      </div>
      <p className="text-base font-[590] leading-[1.2] text-snow">Free to join · No card needed</p>
    </form>
  )
}
