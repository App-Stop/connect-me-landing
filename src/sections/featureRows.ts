import { icons } from '../assets/icons'

export type Row = {
  title: string
  image: string
  alt: string
  items: { icon: string; text: string }[]
  /** image on the right side on desktop */
  reverse?: boolean
  /** anchor id for nav links */
  id?: string
}

export const mapRow: Row = {
  title: 'The map gets you moving.',
  image: '/images/feature-map.webp',
  alt: 'Live social map with people nearby',
  items: [
    { icon: icons.globe, text: 'Live social map' },
    { icon: icons.cheers, text: 'Real date proposals' },
    { icon: icons.users, text: 'Mutual date badges' },
  ],
}

export const chatRow: Row = {
  title: 'Date while you chat',
  image: '/images/feature-chat.webp',
  alt: 'In-app chat with a date proposal',
  reverse: true,
  items: [
    { icon: icons.chat, text: 'In-chat datting' },
    { icon: icons.calendarHeart, text: 'Plan and date' },
    { icon: icons.eyes, text: 'First chat ice-breakers' },
  ],
}

export const safetyRow: Row = {
  id: 'safety',
  title: 'Secure, private and safe dating',
  image: '/images/feature-safety.webp',
  alt: 'Live date status tracking',
  items: [
    { icon: icons.navigationArrow, text: 'Live date tracking' },
    { icon: icons.siren, text: 'Emergency reporting and safety' },
    { icon: icons.shootingStar, text: 'Complete and rate your date' },
  ],
}

export const verifiedRow: Row = {
  title: 'All profiles verified',
  image: '/images/feature-verified.webp',
  alt: 'Identity verification screens',
  reverse: true,
  items: [
    { icon: icons.sealCheck, text: 'Only verified profiles' },
    { icon: icons.userSwitch, text: 'No more catfishing' },
    { icon: icons.shieldCheck, text: 'Safe & secure for everyone' },
  ],
}

export const privacyRow: Row = {
  title: 'Your privacy is non‑negotiable',
  image: '/images/feature-privacy.webp',
  alt: 'Fuzzy location and view alerts',
  items: [
    { icon: icons.mapPinArea, text: 'Fuzzy location sharing' },
    { icon: icons.eyeSlash, text: 'Built‑in stalking safeguards' },
    { icon: icons.bellRinging, text: 'Real‑time view alerts' },
  ],
}
