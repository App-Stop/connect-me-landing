/**
 * Everything that has to be filled in before launch lives here.
 * Values in [square brackets] are placeholders: they render as plain text (not links)
 * and the legal pages show a "draft" notice while `isDraft` is true.
 */
export const SITE = {
  isDraft: false, // set to false once counsel has approved the legal pages and every [placeholder] below is filled

  company: 'Connect Me Dating LLC',
  postalAddress: '30 N Gould St, Ste R, Sheridan, WY 82801, United States',
  supportEmail: 'support@connectme.app', // proposed on the connectme.app domain from the legal drafts: create this mailbox before launch
  privacyEmail: 'privacy@connectme.app', // proposed: create this mailbox (or point it at support) before launch
  dpo: '', // leave empty if no data protection officer is required; the line is then omitted

  effectiveDate: 'December 4, 2026', // update to the real launch date
  lastUpdated: 'December 4, 2026',
  deletionPeriod: '30 days', // matches the one-month response window under GDPR Art. 12(3); must be implemented in the backend

  appStoreUrl: '#', // TODO: App Store listing
  playStoreUrl: '#', // TODO: Google Play listing
} as const

/** True when a config value has been replaced with a real value. */
export const isFilled = (v: string) => !v.trim().startsWith('[')
export const mailto = (v: string, subject?: string) =>
  `mailto:${v}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
