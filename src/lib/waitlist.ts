/**
 * Waitlist API: POST {API}/waitlist  { email, city }   (send only these two fields)
 *   200 { success: true, message }                       -> joined (also for duplicates / existing accounts)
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

export type WaitlistResult =
  | { kind: 'success'; message: string }
  | { kind: 'closed'; message: string }
  | { kind: 'invalid'; fieldErrors: FieldErrors; message: string }
  | { kind: 'error'; message: string }

const GENERIC_ERROR = 'Something went wrong. Please try again in a moment.'

type ApiBody = {
  success?: boolean
  message?: string
  code?: string
  error?: { path?: string; message?: string }[]
}

export async function joinWaitlist(input: { email: string; city: string }): Promise<WaitlistResult> {
  if (!API_URL) return { kind: 'error', message: GENERIC_ERROR }

  let res: Response
  try {
    res = await fetch(`${API_URL}/waitlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: input.email.trim(), city: input.city.trim() }),
    })
  } catch {
    return { kind: 'error', message: 'We couldn’t reach the server. Check your connection and try again.' }
  }

  const body: ApiBody = await res.json().catch(() => ({}))

  if (res.ok && body.success !== false) {
    return { kind: 'success', message: body.message || 'You are on the waitlist' }
  }
  if (res.status === 403 && body.code === 'waitlist_closed') {
    return { kind: 'closed', message: 'The waitlist is closed.' }
  }
  if (res.status === 422 && Array.isArray(body.error)) {
    const fieldErrors: FieldErrors = {}
    for (const e of body.error) {
      const field = e.path?.replace(/^body\./, '')
      if ((field === 'email' || field === 'city') && !fieldErrors[field]) fieldErrors[field] = e.message || 'Invalid value'
    }
    return { kind: 'invalid', fieldErrors, message: 'Please check the highlighted fields.' }
  }
  return { kind: 'error', message: GENERIC_ERROR }
}
