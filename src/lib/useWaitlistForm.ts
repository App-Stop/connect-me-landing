import { useState } from 'react'
import type { FormEvent } from 'react'
import { CITY_MAX, EMAIL_MAX, fieldMessages, joinWaitlist } from './waitlist'
import type { FieldErrors, WaitlistField } from './waitlist'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type Notice = { kind: 'success' | 'error'; title: string; body: string }

/** Shared state + submit logic for every waitlist form on the page. */
export default function useWaitlistForm() {
  const [values, setValues] = useState({ email: '', city: '' })
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [notice, setNotice] = useState<Notice | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const setField = (field: WaitlistField) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (fieldErrors[field]) setFieldErrors((e) => ({ ...e, [field]: undefined }))
    if (notice) setNotice(null)
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    const form = e.currentTarget
    const focusField = (field: WaitlistField) => (form.elements.namedItem(field) as HTMLInputElement | null)?.focus()

    const email = values.email.trim()
    const city = values.city.trim()
    const errors: FieldErrors = {}
    if (!email) errors.email = fieldMessages.emailMissing
    else if (email.length > EMAIL_MAX) errors.email = fieldMessages.emailTooLong
    else if (!EMAIL_RE.test(email)) errors.email = fieldMessages.emailInvalid
    if (!city) errors.city = fieldMessages.cityMissing
    else if (city.length > CITY_MAX) errors.city = fieldMessages.cityTooLong
    setFieldErrors(errors)
    setNotice(null)
    if (errors.email || errors.city) {
      focusField(errors.email ? 'email' : 'city')
      return
    }

    setSubmitting(true)
    const result = await joinWaitlist({ email, city })
    setSubmitting(false)

    switch (result.kind) {
      case 'success':
        setNotice({
          kind: 'success',
          title: 'You’re on the waitlist!',
          body: `Thanks for joining. We’ll email ${email} as soon as Connect Me is ready for you.`,
        })
        setValues({ email: '', city: '' })
        break
      case 'closed':
        setNotice({
          kind: 'error',
          title: 'The waitlist is closed',
          body: 'We’re not taking new sign-ups right now. Thanks for your interest in Connect Me.',
        })
        break
      case 'invalid':
        setFieldErrors(result.fieldErrors)
        focusField(result.fieldErrors.email ? 'email' : 'city')
        break
      default:
        setNotice(
          result.reason === 'network'
            ? { kind: 'error', title: 'No connection', body: 'We couldn’t reach the server. Check your internet connection and try again.' }
            : { kind: 'error', title: 'Something went wrong', body: 'That’s on us, not you. Please try again in a moment.' },
        )
    }
  }

  return { values, setField, fieldErrors, notice, submit, submitting }
}
