import { SITE } from '../config/site'
import type { LegalDocData } from './types'

/*
 * Source: connect-me-mobileapp docs/privacy-policy-draft.md
 * Reviewer-only instructions from the draft (retention, AI provider, vendors, jurisdictions, cookies) are NOT
 * rendered on the page. Still open before publishing:
 *  - confirm the Firebase / analytics configuration and consent choices
 *  - name the AI provider(s) and what they keep; do not claim "not used for training" unless contracted
 *  - confirm whether data is sold/shared or used for targeted advertising
 *  - set and implement retention (face-verification sessions have no expiry today; messages, reports, media, backups, logs)
 *  - confirm public-profile fields / whether coordinates, city or only distance are exposed
 *  - confirm the AI provider named below and what it keeps; confirm Firebase / Maps / analytics vendors are current
 *  - counsel review for every launch jurisdiction; add cookie disclosures if the website uses cookies
 */
export const privacy: LegalDocData = {
  title: 'Privacy Policy',
  eyebrow: 'Legal',
  intro:
    'This Privacy Policy explains how Connect Me collects, uses, shares and retains information when you use the app and related services.',
  preamble: [
    {
      t: 'p',
      text: `This Privacy Policy explains how **${SITE.company}** (“Connect Me,” “we,” “us,” or “our”) collects, uses, shares, and retains information when you use the Connect Me mobile application and related services (the “Service”).`,
    },
    {
      t: 'ul',
      items: [
        `**Controller and contact:** ${SITE.company}, ${SITE.postalAddress}`,
        `**Privacy contact:** ${SITE.privacyEmail}`,
        ...(SITE.dpo ? [`**Data protection officer:** ${SITE.dpo}`] : []),
      ],
    },
  ],
  sections: [
    {
      id: 'who',
      title: '1. Who can use Connect Me',
      blocks: [
        {
          t: 'p',
          text: `Connect Me is for adults. You must be at least 18 years old to create or use an account. We do not knowingly allow anyone under 18 to use the Service. If you believe a minor has created an account, contact us at ${SITE.privacyEmail}.`,
        },
      ],
    },
    {
      id: 'collect',
      title: '2. Information we collect',
      blocks: [
        { t: 'p', text: 'The information we collect depends on the features you use.' },
        { t: 'h3', text: 'Information you provide' },
        {
          t: 'ul',
          items: [
            '**Account and profile information:** email address used for sign-in and verification; name; phone number, if provided; date of birth and age; gender and display preferences; dating intentions and preferences; biography; hobbies; and other profile details.',
            '**Photos and other content:** profile and gallery photos, chat messages and attachments, reactions, date or connection requests, reports, support tickets, and information you include in those submissions.',
            '**Location and discovery preferences:** device location when you grant permission; saved location such as city, state, and country; distance, age, gender, and other discovery preferences; and places or venues you choose in the Service. Location is used to find nearby profiles and may be used to calculate and show an approximate location or distance to other members.',
            '**Communications:** information you send to support and information related to reports, blocks, and account-deletion requests.',
          ],
        },
        { t: 'h3', text: 'Information created by face verification' },
        {
          t: 'p',
          text: 'Face verification is an optional, on-device check used to award a profile trust badge. The app analyzes your primary profile photo and a live camera view on your device to perform face matching and a liveness challenge. The temporary face embedding is held in memory; the live capture and temporary downloaded image are deleted from the device after processing, subject to best-effort local cleanup.',
        },
        {
          t: 'p',
          text: 'The app does **not** send the face images or face embedding to our server for this check. It sends the result and related verification data, which may include the outcome, reason code, similarity score, liveness/challenge flags, model version, app version, platform, and timestamps. The badge is a trust signal, not a government-ID check or a guarantee of identity.',
        },
        { t: 'h3', text: 'Information collected from your device and service use' },
        {
          t: 'ul',
          items: [
            '**Location data:** if you grant location permission, the app may use device coordinates to find nearby people and resolve or update your location. You can manage permission in your device settings; some discovery features may not work without it.',
            '**Device and app data:** app version, platform, notification token, technical logs, and information needed to maintain sign-in, prevent abuse, and troubleshoot the Service.',
            '**Analytics and crash diagnostics:** we use Firebase Analytics and Crashlytics. Analytics may record screen views and feature events, and may associate an internal account identifier with activity. Crash diagnostics may include technical information about an error.',
            '**Purchases:** subscription status and store transaction identifiers or purchase tokens needed to verify purchases. Purchases are handled through Apple’s App Store or Google Play; we do not receive your full payment-card number from those stores.',
          ],
        },
        { t: 'h3', text: 'AI-assisted writing' },
        {
          t: 'p',
          text: 'If you use the optional chat-writing feature, the topic or draft text you submit is sent to us to generate or revise suggested wording. The feature returns a draft; it does not send a message for you. You choose whether to edit and send the suggestion.',
        },
        { t: 'p', text: 'The text you submit to this feature is processed by Google’s Gemini API to produce the suggestion.' },
      ],
    },
    {
      id: 'use',
      title: '3. How we use information',
      blocks: [
        { t: 'p', text: 'We use information to:' },
        {
          t: 'ul',
          items: [
            'create and maintain accounts, authenticate users, and provide profile and discovery features;',
            'show nearby profiles, calculate approximate distances, and support connection, date, and messaging features;',
            'display user-submitted content and deliver notifications;',
            'provide optional face verification and maintain its result and audit records;',
            'generate optional AI-assisted writing suggestions;',
            'process, verify, restore, and manage subscriptions;',
            'respond to support requests, investigate reports, enforce our terms, prevent fraud, and protect members and the Service;',
            'understand feature use, diagnose errors, maintain security, and improve the Service; and',
            'comply with legal obligations and respond to lawful requests.',
          ],
        },
        {
          t: 'p',
          text: 'Where applicable law requires a legal basis, we rely on the basis appropriate to the activity, such as providing the Service you request, your consent, our legitimate interests in operating and protecting the Service, or compliance with legal obligations.',
        },
      ],
    },
    {
      id: 'share',
      title: '4. How information is shared',
      blocks: [
        { t: 'p', text: 'We share information as described below:' },
        {
          t: 'ul',
          items: [
            '**With other members:** profile details and photos you choose to display, relevant dating preferences, verification-badge status, and information needed for connections or conversations. The app tells users that their approximate location may be visible to other Connect Me users.',
            '**With service providers:** providers that host and operate the Service, store or deliver media, send sign-in or push notifications, provide maps/place search, process analytics and crash reports, or support AI-assisted writing. Our providers include Firebase and Google Maps/Places services, Google’s Gemini API (AI-assisted writing), Apple’s App Store, and Google Play.',
            '**With app stores:** Apple or Google may process purchase and subscription information under their own terms and privacy policies.',
            '**For safety or legal reasons:** when reasonably necessary to investigate abuse, protect members or rights, enforce our terms, or comply with law.',
            '**In a business transaction:** in connection with a merger, acquisition, financing, reorganization, or sale of assets, subject to appropriate safeguards.',
            '**At your direction:** when you ask us to share information or connect to a third-party service.',
          ],
        },
        {
          t: 'p',
          text: '**Sale and advertising:** we do not sell your personal information, and we do not share it or use it for targeted (cross-context behavioral) advertising.',
        },
      ],
    },
    {
      id: 'retention',
      title: '5. Retention and account deletion',
      blocks: [
        {
          t: 'p',
          text: 'We keep information for as long as reasonably necessary to provide the Service, meet the purposes described in this Policy, resolve disputes, enforce our terms, and meet legal, accounting, or safety obligations. Retention periods depend on the type of information and the reason it is held.',
        },
        {
          t: 'p',
          text: `You can request account deletion through the in-app account-deletion flow (see the [account deletion guide](/delete-account)). After a confirmed deletion, we delete or de-identify account information within **${SITE.deletionPeriod}**, except information we must or may retain for legal, safety, fraud-prevention, dispute-resolution, or financial-record purposes. Any retained information is restricted to those purposes and deleted when no longer needed.`,
        },
        {
          t: 'p',
          text: 'Deleting your Connect Me account does not cancel an App Store or Google Play subscription. Cancel it separately through the store where you purchased it.',
        },
      ],
    },
    {
      id: 'rights',
      title: '6. Your choices and privacy rights',
      blocks: [
        {
          t: 'p',
          text: 'You can edit profile information in the app, manage location and camera permissions in your device settings, and manage push notifications through the app or device settings. You can request account deletion in the app.',
        },
        {
          t: 'p',
          text: `Depending on your location, you may have rights to access, correct, delete, export, restrict, or object to certain processing of your personal information, or withdraw consent where processing relies on consent. To make a request, contact ${SITE.privacyEmail}. We may need to verify your identity before responding. You may also have the right to complain to your local data protection authority.`,
        },
      ],
    },
    {
      id: 'security',
      title: '7. Security',
      blocks: [
        {
          t: 'p',
          text: 'We use administrative, technical, and organizational measures designed to protect information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.',
        },
      ],
    },
    {
      id: 'international',
      title: '8. International processing',
      blocks: [
        {
          t: 'p',
          text: 'We and our service providers may process information in countries other than the country where you live. Those countries may have different data-protection laws. Where required, we use appropriate safeguards for those transfers.',
        },
      ],
    },
    {
      id: 'third-party',
      title: '9. Third-party services',
      blocks: [
        {
          t: 'p',
          text: 'The Service may rely on third-party services or link to third-party websites. Their privacy practices are governed by their own notices, including those of Firebase/Google, Google Maps/Places, Apple, Google Play, and the AI provider we use.',
        },
      ],
    },
    {
      id: 'changes',
      title: '10. Changes to this Policy',
      blocks: [
        {
          t: 'p',
          text: 'We may update this Policy. We will update the “Last updated” date and provide additional notice when required by law. If a change materially affects your rights, we will provide notice through the Service or another appropriate channel.',
        },
      ],
    },
    {
      id: 'contact',
      title: '11. Contact us',
      blocks: [
        { t: 'p', text: 'Questions or privacy requests:' },
        {
          t: 'ul',
          items: [
            `**${SITE.company}**`,
            `**Email:** ${SITE.privacyEmail}`,
            `**Postal address:** ${SITE.postalAddress}`,
            ...(SITE.dpo ? [SITE.dpo] : []),
          ],
        },
        { t: 'p', text: 'You can also use our [Contact Us](/contact) page.' },
      ],
    },
  ],
}
