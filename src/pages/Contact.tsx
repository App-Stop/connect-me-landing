import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import PageLayout from '../components/page/PageLayout'
import { Card, Cards, ContactValue, MailIcon, Section } from '../components/page/blocks'
import { SITE, isFilled, mailto } from '../config/site'

const TOPICS = [
  'Account or login help',
  'Billing or subscription',
  'Safety concern or report',
  'Delete my account',
  'Privacy request',
  'Something else',
]

const field =
  'w-full rounded-2xl border border-white/15 bg-ink/60 px-4 py-3.5 text-[17px] text-white outline-none transition focus:border-accent focus:ring-[3px] focus:ring-accent/25 placeholder:text-white/40'

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' })
  const [note, setNote] = useState('Your email app will open with the message filled in.')
  const ready = isFilled(SITE.supportEmail)
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setNote('Please fill in your name, email and message.')
      return
    }
    const body = `${form.message.trim()}\n\n—\nName: ${form.name.trim()}\nAccount email: ${form.email.trim()}`
    window.location.href = `${mailto(SITE.supportEmail, `[Connect Me support] ${form.topic}`)}&body=${encodeURIComponent(body)}`
    setNote('Opening your email app…')
  }

  return (
    <form onSubmit={submit} noValidate className="mt-6 grid gap-4 rounded-[28px] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-[15px] font-semibold text-mist">
          Your name
          <input className={field} type="text" autoComplete="name" placeholder="Jane Doe" value={form.name} onChange={set('name')} required />
        </label>
        <label className="grid gap-2 text-[15px] font-semibold text-mist">
          Account email
          <input className={field} type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} required />
        </label>
      </div>
      <label className="grid gap-2 text-[15px] font-semibold text-mist">
        What do you need help with?
        <select className={field} value={form.topic} onChange={set('topic')}>
          {TOPICS.map((t) => (
            <option key={t} className="text-black">
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-[15px] font-semibold text-mist">
        Message
        <textarea className={`${field} min-h-[150px] resize-y`} placeholder="Tell us what’s going on…" value={form.message} onChange={set('message')} required />
      </label>
      <button
        type="submit"
        disabled={!ready}
        className="btn-lift justify-self-start rounded-[30px] bg-brand-b px-8 py-4 text-[20px] font-[590] text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Send message
      </button>
      <small className="text-sm text-muted" role="status">
        {ready ? note : 'The support email address has not been set yet (src/config/site.ts).'}
      </small>
    </form>
  )
}

export default function Contact() {
  return (
    <PageLayout
      title="Contact Us"
      eyebrow="Support"
      heading={
        <>
          We’re here to <span className="text-accent">help</span>
        </>
      }
      intro="Questions about your account, a date, a subscription or your safety? Reach the Connect Me support team using any of the options below."
    >
      <Section id="contact-options" title="Contact support">
        <Cards>
          <Card icon={<MailIcon />} title="Email support" text="Best for account questions, billing and anything you want to attach screenshots to.">
            <ContactValue value={SITE.supportEmail} href={mailto(SITE.supportEmail)} />
          </Card>
        </Cards>
      </Section>

      <Section id="message" title="Send us a message">
        <p>Fill in the form and it opens a ready-to-send email to our support team in your email app.</p>
        <ContactForm />
      </Section>

      <Section id="quick-help" title="Quick help">
        <ul className="bullets">
          <li>
            <b>Delete your account:</b> follow the steps in the <Link to="/delete-account">account deletion guide</Link>.
          </li>
          <li>
            <b>Cancel or manage ConnectMe+:</b> subscriptions are billed by the App Store or Google Play, so they are managed in your store account settings. Deleting your Connect Me account does not cancel them.
          </li>
          <li>
            <b>Report someone or feel unsafe:</b> use the report and block options inside the app. If you are in immediate danger, contact your local emergency services first.
          </li>
          <li>
            <b>How we handle your data:</b> read our <Link to="/privacy">Privacy Policy</Link> and <Link to="/terms">Terms and Conditions</Link>.
          </li>
        </ul>
      </Section>
    </PageLayout>
  )
}
