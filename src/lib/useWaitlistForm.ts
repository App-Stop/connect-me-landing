import { useState } from 'react'
import type { FormEvent } from 'react'
import { CITY_MAX, EMAIL_MAX, joinWaitlist } from './waitlist'
import type { FieldErrors, WaitlistField } from './waitlist'

type Status = 'idle' | 'submitting' | 'success' | 'closed' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Shared state + submit logic for every waitlist form on the page. */
export default function useWaitlistForm() {
  const [values, setValues] = useState({ email: '', city: '' })
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const setField = (field: WaitlistField) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (fieldErrors[field]) setFieldErrors((e) => ({ ...e, [field]: undefined }))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'submitting') return

    const email = values.email.trim()
    const city = values.city.trim()
    const errors: FieldErrors = {}
    if (!email) errors.email = 'Enter your email address.'
    else if (!EMAIL_RE.test(email) || email.length > EMAIL_MAX) errors.email = 'Enter a valid email address.'
    if (!city) errors.city = 'Enter your city.'
    else if (city.length > CITY_MAX) errors.city = `City must be ${CITY_MAX} characters or fewer.`
    setFieldErrors(errors)
    if (errors.email || errors.city) {
      setStatus('idle')
      setMessage('')
      return
    }

    setStatus('submitting')
    setMessage('')
    const result = await joinWaitlist({ email, city })
    switch (result.kind) {
      case 'success':
        setStatus('success')
        setMessage(result.message)
        setValues({ email: '', city: '' })
        break
      case 'closed':
        setStatus('closed')
        setMessage(result.message)
        break
      case 'invalid':
        setStatus('idle')
        setFieldErrors(result.fieldErrors)
        setMessage(Object.keys(result.fieldErrors).length ? '' : result.message)
        break
      default:
        setStatus('error')
        setMessage(result.message)
    }
  }

  return { values, setField, fieldErrors, status, message, submit, submitting: status === 'submitting' }
}
