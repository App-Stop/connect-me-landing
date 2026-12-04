/**
 * Waitlist API: POST {API}/waitlist  { email, city }   (send only these two fields)
 *   200 { success: true, message }                       -> two messages:
 *        "You are on the waitlist"  (new join or repeated join)  -> the page shows its own "you're on the list" text
 *        any other message, e.g. "You already have a Connect Me account. Waitlist benefits are for new accounts
 *        only." (the email has an account and is not saved)       -> the page shows the server's message
 *   422 { error: [{ path: 'body.email', message }] }     -> show the error next to that field
 *   403 { code: 'waitlist_closed', message }             -> the waitlist is closed
 */
export const EMAIL_MAX = 254
export const CITY_MAX = 100

// Set VITE_API_URL to point at another API (e.g. production). When it is not set, the dev API is used.
const DEFAULT_API_URL = 'https://api.dev.connectme.appstopworkforce.com'
const API_URL = ((import.meta.env.VITE_API_URL as string | undefined)?.trim() || DEFAULT_API_URL).replace(/\/+$/, '')

export type WaitlistField = 'email' | 'city'
export type FieldErrors = Partial<Record<WaitlistField, string>>

/** Plain-language messages for each field, used for both our own checks and the server's 422 errors. */
export const fieldMessages = {
  emailMissing: 'Enter your email address.',
  emailInvalid: 'Enter a valid email address, like you@example.com.',
  emailTooLong: `Email addresses can be up to ${EMAIL_MAX} characters.`,
  cityMissing: 'Enter the city you live in.',
  cityTooLong: `City can be up to ${CITY_MAX} characters.`,
} as const

function friendlyFieldError(field: WaitlistField, serverMessage: string | undefined): string {
  const m = (serverMessage ?? '').toLowerCase()
  const tooLong = /long|max|most|exceed|character/.test(m)
  if (field === 'email') {
    if (tooLong) return fieldMessages.emailTooLong
    if (/required|empty/.test(m)) return fieldMessages.emailMissing
    return fieldMessages.emailInvalid
  }
  return tooLong ? fieldMessages.cityTooLong : fieldMessages.cityMissing
}

export type WaitlistResult =
  | { kind: 'success'; message: string }
  | { kind: 'closed' }
  | { kind: 'invalid'; fieldErrors: FieldErrors }
  | { kind: 'error'; reason: 'network' | 'server' }

type ApiBody = {
  success?: boolean
  message?: string
  code?: string
  error?: { path?: string; message?: string }[]
}

export async function joinWaitlist(input: { email: string; city: string }): Promise<WaitlistResult> {
  let res: Response
  try {
    res = await fetch(`${API_URL}/waitlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: input.email.trim(), city: input.city.trim() }),
    })
  } catch {
    return { kind: 'error', reason: 'network' }
  }

  const body: ApiBody = await res.json().catch(() => ({}))

  if (res.ok && body.success !== false) return { kind: 'success', message: body.message ?? '' }
  if (res.status === 403 && body.code === 'waitlist_closed') return { kind: 'closed' }
  if (res.status === 422 && Array.isArray(body.error)) {
    const fieldErrors: FieldErrors = {}
    for (const e of body.error) {
      const field = e.path?.replace(/^body\./, '')
      if ((field === 'email' || field === 'city') && !fieldErrors[field]) fieldErrors[field] = friendlyFieldError(field, e.message)
    }
    if (fieldErrors.email || fieldErrors.city) return { kind: 'invalid', fieldErrors }
  }
  return { kind: 'error', reason: 'server' }
}
