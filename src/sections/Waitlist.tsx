import { icons } from '../assets/icons'
import { reveal } from '../lib/reveal'
import useWaitlistForm from '../lib/useWaitlistForm'
import { CITY_MAX, EMAIL_MAX } from '../lib/waitlist'

const perks = ['Extra dates every month', 'Extra broadcasts', 'Locked-in launch discount', 'Early access']

const steps = [
  { n: 1, title: 'Join free', text: 'Takes ten seconds. Your spot is locked in.' },
  { n: 2, title: 'Share your link', text: 'Get your personal invite link right after joining.' },
  { n: 3, title: 'Unlock more', text: 'Every friend who joins earns you extra dates and broadcasts.' },
]

function Toast({
  avatar,
  title,
  sub,
  className,
}: {
  avatar: string
  title: string
  sub: string
  className: string
}) {
  return (
    <div
      className={`absolute hidden w-max items-center gap-3 rounded-full border border-white/10 py-2.5 pl-2.5 pr-[22px] shadow-[0_16px_40px_rgba(0,0,0,0.5)] blur-[2px] lg:flex ${className}`}
    >
      <img src={avatar} alt="" className="size-11 rounded-full object-cover" />
      <div className="flex flex-col gap-0.5 whitespace-nowrap">
        <p className="text-base font-[590] leading-[1.2] text-white">{title}</p>
        <p className="text-[13px] leading-[1.2] text-white/55">{sub}</p>
      </div>
    </div>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  className,
  value,
  onChange,
  error,
  maxLength,
  autoComplete,
}: {
  label: string
  name: string
  type?: string
  placeholder: string
  className: string
  value: string
  onChange: (v: string) => void
  error?: string
  maxLength: number
  autoComplete: string
}) {
  return (
    <label className={`flex flex-col gap-2.5 ${className}`}>
      <span className="text-sm font-[510] leading-[1.2] text-white/70">{label}</span>
      <input
        type={type}
        name={name}
        required
        maxLength={maxLength}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        placeholder={placeholder}
        className={`h-14 w-full rounded-[32px] border bg-white/[0.06] px-6 text-base text-white outline-none placeholder:text-white/45 focus:border-accent/60 lg:h-16 ${
          error ? 'border-[#ff8585]' : 'border-white/[0.14]'
        }`}
      />
      {error && (
        <span role="alert" className="text-sm font-[510] leading-[1.2] text-[#ff8585]">
          {error}
        </span>
      )}
    </label>
  )
}

export default function Waitlist() {
  const form = useWaitlistForm()
  return (
    <section id="waitlist" className="relative mx-auto max-w-[1920px] px-5 pb-16 pt-16 sm:px-8 lg:h-[1306px] lg:px-0 lg:pb-0 lg:pt-10">
      {/* soft red glow behind the pass */}
      <div className="pointer-events-none absolute left-1/2 top-[45%] h-[360px] w-[90%] -translate-x-1/2 animate-breathe rounded-full bg-accent/[0.22] blur-[110px] lg:left-[310px] lg:top-[560px] lg:h-[520px] lg:w-[1300px] lg:translate-x-0" />

      <div className="relative flex flex-col items-center">
        <div {...reveal()} className="flex items-center gap-3.5 rounded-full border border-white/[0.12] bg-white/[0.06] py-2 pl-2 pr-5">
          <div className="flex pl-px">
            {['/images/early-1.png', '/images/early-2.png', '/images/early-3.png'].map((s, i) => (
              <img
                key={s}
                src={s}
                alt=""
                className={`size-8 rounded-full object-cover ring-[3px] ring-[#1c1a1a] ${i ? '-ml-2.5' : ''}`}
              />
            ))}
          </div>
          <span className="text-sm font-[510] leading-[1.2] text-snow/90 sm:text-base">
            Early members are already lining up
          </span>
        </div>

        <div className="mt-10 flex flex-col items-center gap-6 text-center lg:mt-14">
          <h2 {...reveal('up', 100)} className="text-[40px] font-[860] leading-[1.02] tracking-[-0.02em] sm:text-[64px] lg:text-[96px]">
            Get on the map
            <br />
            <span className="text-accent">before everyone else.</span>
          </h2>
          <p {...reveal('up', 200)} className="max-w-[900px] text-lg leading-[1.4] text-white/70 lg:text-[24px]">
            Join free. Get extra dates, extra broadcasts and a locked-in launch discount.
            <br className="hidden sm:block" /> No card, free to join.
          </p>
        </div>

        {/* Early access pass */}
        <div {...reveal('zoom', 150)} className="relative mt-12 w-full max-w-[1120px] lg:mt-[52px]">
          <Toast
            avatar="/images/avatar-lucia.webp"
            title="Lucia just joined"
            sub="Brooklyn · 2 min ago"
            className="animate-float z-0 left-[-195px] top-[125px] rotate-[-4deg] bg-pass"
          />

          <div className="relative z-10 flex flex-col rounded-[32px] shadow-[0_40px_120px_rgba(240,61,61,0.18)] lg:flex-row">
            <div className="flex flex-1 flex-col gap-7 rounded-t-[32px] border border-accent/[0.18] bg-pass px-6 py-8 sm:px-10 lg:rounded-l-[32px] lg:rounded-tr-none lg:pb-11 lg:pl-12 lg:pr-14 lg:pt-12">
              <p className="text-sm font-[590] uppercase leading-[1.2] tracking-[0.14em] text-accent">Early access pass</p>
              <h3 className="text-[30px] font-bold leading-[1.2] tracking-[-0.01em] lg:text-[40px]">Claim your free spot</h3>
              <form onSubmit={form.submit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <Field label="Email address" name="email" type="email" autoComplete="email" maxLength={EMAIL_MAX} placeholder="you@example.com" className="sm:flex-1" value={form.values.email} onChange={form.setField('email')} error={form.fieldErrors.email} />
                <Field label="City" name="city" autoComplete="address-level2" maxLength={CITY_MAX} placeholder="Texas, US" className="sm:w-[200px] sm:shrink-0" value={form.values.city} onChange={form.setField('city')} error={form.fieldErrors.city} />
                <button
                  type="submit"
                  disabled={form.submitting}
                  className="mt-2 h-14 shrink-0 rounded-[32px] bg-brand-b2 pl-8 pr-7 text-base font-[590] leading-[1.2] btn-lift text-white shadow-[0_4px_32px_rgba(240,61,61,0.1)] hover:brightness-110 disabled:cursor-wait disabled:opacity-70 sm:mt-[34px] lg:h-16"
                >
                  {form.submitting ? 'Joining…' : 'Join the waitlist'}
                </button>
              </form>
              <p
                role="status"
                aria-live="polite"
                className={`-mt-3 text-[15px] font-[510] leading-[1.2] ${form.status === 'success' ? 'text-white' : 'text-[#ff8585]'}`}
              >
                {form.message}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                {['Free to join', 'No card needed'].map((t) => (
                  <span key={t} className="flex items-center gap-2 text-[15px] leading-[1.2] text-white/60">
                    <img src={icons.checkRed} alt="" className="size-4" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative flex flex-col justify-between gap-[18px] rounded-b-[32px] border border-white/25 bg-brand-diag px-6 py-8 sm:px-10 lg:w-[351px] lg:rounded-l-none lg:rounded-r-[32px] lg:pb-11 lg:pl-11 lg:pr-10 lg:pt-12">
              {/* perforation */}
              <span className="absolute inset-x-0 top-0 border-t-2 border-dashed border-white/35 lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:border-l-2 lg:border-t-0" />
              <p className="text-sm font-[590] uppercase leading-[1.2] tracking-[0.14em] text-white/80">You get</p>
              {perks.map((p) => (
                <div key={p} className="flex items-center gap-3">
                  <img src={icons.checkWhite} alt="" className="size-6" />
                  <span className="text-lg font-[510] leading-[1.2] lg:whitespace-nowrap">{p}</span>
                </div>
              ))}
              <p className="text-[15px] leading-[1.2] text-white/75">+ more when friends join</p>
            </div>
          </div>

          <Toast
            avatar="/images/avatar-jason.png"
            title="Jason invited 3 friends"
            sub="Unlocked extra dates"
            className="animate-float-slow z-20 left-[1044.45px] top-[315px] rotate-[3deg] bg-pass/80 backdrop-blur-[5px]"
          />
        </div>

        {/* Referral journey */}
        <div className="mt-14 flex w-full max-w-[1120px] flex-col items-center gap-9 lg:mt-[60px] lg:pt-6">
          <p {...reveal()} className="text-center text-sm font-[590] uppercase leading-[1.2] tracking-[0.14em] text-accent">
            Then, invite friends and earn more
          </p>
          <div className="relative grid w-full gap-10 sm:grid-cols-3 sm:gap-0">
            <span className="absolute left-[19.2%] right-[19.2%] top-7 hidden border-t-2 border-dashed border-white/[0.22] sm:block" />
            {steps.map((s, i) => (
              <div key={s.n} {...reveal('up', 100 + i * 150)} className="relative flex flex-col items-center gap-4">
                <span
                  className={`flex size-14 items-center justify-center rounded-full text-[20px] font-bold ${
                    s.n === 3
                      ? 'animate-glow bg-brand-b2 shadow-[0_0_40px_rgba(240,61,61,0.3)]'
                      : 'border border-white/[0.16] bg-pass'
                  }`}
                >
                  {s.n}
                </span>
                <div className="flex w-full max-w-[280px] flex-col items-center gap-2 px-2 text-center lg:px-0">
                  <p className="text-[22px] font-[590] leading-[1.2]">{s.title}</p>
                  <p className="text-base leading-[1.5] text-white/60">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
