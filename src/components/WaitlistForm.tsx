import type { RevealProps } from '../lib/reveal'
import useWaitlistForm from '../lib/useWaitlistForm'
import { CITY_MAX, EMAIL_MAX } from '../lib/waitlist'

type Props = {
  /** "light" = hero (white inputs, red button), "glass" = final CTA (translucent inputs, white button) */
  tone: 'light' | 'glass'
  emailWidth: number
  reveal?: RevealProps
}

export default function WaitlistForm({ tone, emailWidth, reveal }: Props) {
  const { values, setField, fieldErrors, status, message, submit, submitting } = useWaitlistForm()

  const input =
    tone === 'light'
      ? 'bg-snow text-ink placeholder:text-ink/50'
      : 'bg-white/20 border border-white/20 text-snow placeholder:text-snow/70'
  const button =
    tone === 'light'
      ? 'bg-brand-b text-snow text-[18px] lg:text-[20px] font-[590] px-8 hover:brightness-110'
      : 'bg-snow text-accent text-base font-bold lg:w-[240px] hover:bg-white'
  // red text on the dark hero, white on the red final-CTA card
  const errorText = tone === 'light' ? 'text-[#ff8585]' : 'text-white'
  const invalid = (f: 'email' | 'city') => (fieldErrors[f] ? 'ring-2 ring-[#ff8585]' : '')

  return (
    <form {...reveal} onSubmit={submit} noValidate className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <label className="flex flex-col gap-3 sm:shrink-0" style={{ ['--w' as string]: `${emailWidth}px` }}>
          <span className="text-base font-[590] leading-[1.2] text-snow">Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={EMAIL_MAX}
            value={values.email}
            onChange={(e) => setField('email')(e.target.value)}
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? 'wl-email-error' : undefined}
            placeholder="you@example.com"
            className={`h-14 w-full rounded-[32px] pl-5 pr-4 text-base font-[510] outline-none ring-accent/60 focus:ring-2 lg:h-16 sm:w-[var(--w)] ${input} ${invalid('email')}`}
          />
          {fieldErrors.email && (
            <span id="wl-email-error" role="alert" className={`text-sm font-[590] leading-[1.2] ${errorText}`}>
              {fieldErrors.email}
            </span>
          )}
        </label>
        <label className="flex flex-col gap-3 sm:shrink-0">
          <span className="text-base font-[590] leading-[1.2] text-snow">City</span>
          <input
            type="text"
            name="city"
            autoComplete="address-level2"
            required
            maxLength={CITY_MAX}
            value={values.city}
            onChange={(e) => setField('city')(e.target.value)}
            aria-invalid={!!fieldErrors.city}
            aria-describedby={fieldErrors.city ? 'wl-city-error' : undefined}
            placeholder="Texas, US"
            className={`h-14 w-full rounded-[32px] pl-5 pr-4 text-base font-[510] outline-none ring-accent/60 focus:ring-2 lg:h-16 sm:w-[160px] ${input} ${invalid('city')}`}
          />
          {fieldErrors.city && (
            <span id="wl-city-error" role="alert" className={`text-sm font-[590] leading-[1.2] ${errorText}`}>
              {fieldErrors.city}
            </span>
          )}
        </label>
        <button
          type="submit"
          disabled={submitting}
          className={`mt-2 h-14 shrink-0 rounded-[32px] btn-lift leading-[1.2] disabled:cursor-wait disabled:opacity-70 sm:mt-[31px] lg:h-16 ${button}`}
        >
          {submitting ? 'Joining…' : 'Join the waitlist'}
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`text-base font-[590] leading-[1.2] ${status === 'closed' || status === 'error' ? errorText : 'text-snow'}`}
      >
        {message || 'Free to join · No card needed'}
      </p>
    </form>
  )
}
