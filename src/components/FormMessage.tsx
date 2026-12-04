import type { Notice } from '../lib/useWaitlistForm'

type Props = {
  notice: Notice
  /** "dark" = on the dark page / pass card, "red" = on the red final-CTA card */
  surface: 'dark' | 'red'
}

const styles = {
  dark: {
    success: 'border-emerald-300/40 bg-emerald-400/15 text-emerald-50',
    error: 'border-[#ff8585]/45 bg-accent/15 text-[#ffd0d0]',
  },
  red: {
    success: 'border-white/60 bg-white text-ink',
    error: 'border-white/40 bg-ink/45 text-white',
  },
} as const

const iconColor = {
  dark: { success: 'text-emerald-300', error: 'text-[#ff8585]' },
  red: { success: 'text-emerald-600', error: 'text-white' },
} as const

/** Inline result banner for the waitlist forms (success, closed, network / server problems). */
export default function FormMessage({ notice, surface }: Props) {
  const { kind, title, body } = notice
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className={`animate-notice flex items-start gap-3 rounded-2xl border px-4 py-3 ${styles[surface][kind]}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden className={`mt-0.5 size-6 shrink-0 fill-none stroke-current ${iconColor[surface][kind]}`} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        {kind === 'success' ? (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="m8 12.5 2.8 2.8L16 9.8" />
          </>
        ) : (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7.5v5.5M12 16.4v.1" />
          </>
        )}
      </svg>
      <div className="flex flex-col gap-0.5">
        <p className="text-base font-[590] leading-[1.25]">{title}</p>
        <p className="text-[15px] leading-[1.4] opacity-90">{body}</p>
      </div>
    </div>
  )
}
