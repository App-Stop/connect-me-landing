import { SITE } from '../config/site'
import type { LegalDocData } from './types'

/** Published as the app's child safety standards page (required for the Google Play listing). */
export const childSafety: LegalDocData = {
  title: 'Child Safety Standards',
  eyebrow: 'Safety',
  intro: 'What is prohibited on Connect Me, how to report a concern, and what we do when we receive a report.',
  meta: 'Last updated: December 5, 2026',
  preamble: [
    {
      t: 'p',
      text: `Connect Me, operated by **${SITE.company}**, is a dating app for adults aged 18 and over. We have zero tolerance for child sexual abuse and exploitation (CSAE) and child sexual abuse material (CSAM).`,
    },
  ],
  sections: [
    {
      id: 'prohibited',
      title: '1. What is prohibited',
      blocks: [
        { t: 'p', text: 'You must not use Connect Me to:' },
        {
          t: 'ul',
          items: [
            'create, upload, share, request, store or link to child sexual abuse material, including computer-generated or AI-generated material;',
            'sexualise a minor in photos, messages, profile text or any other content;',
            'groom, solicit, contact or arrange to meet a minor;',
            'engage in sextortion, trafficking or any other exploitation of a child;',
            'promote, encourage or normalise the sexual abuse or exploitation of children.',
          ],
        },
      ],
    },
    {
      id: 'adults-only',
      title: '2. Adults only',
      blocks: [
        {
          t: 'p',
          text: 'You must be at least 18 to create or use an account. If we learn or reasonably believe that a user is under 18, we suspend or remove the account.',
        },
      ],
    },
    {
      id: 'report',
      title: '3. How to report',
      blocks: [
        {
          t: 'p',
          text: 'In the app, you can report a member from their profile or from your chat with them, and choose “Underage user” or another reason. You can also block them. You can contact us through a support ticket in the app’s settings, or by email at ' +
            `${SITE.supportEmail}.`,
        },
        {
          t: 'p',
          text: '**If a child is in immediate danger, contact your local emergency services or police first.**',
        },
      ],
    },
    {
      id: 'our-response',
      title: '4. What we do with reports',
      blocks: [
        {
          t: 'ul',
          items: [
            'We review reports about child safety and treat them as a priority.',
            'We remove violating content and suspend or ban the accounts involved.',
            'We preserve information where the law requires it.',
            'We report confirmed child sexual abuse material to the National Center for Missing & Exploited Children (NCMEC) or the relevant regional authority.',
            'We cooperate with law enforcement as required by law.',
          ],
        },
      ],
    },
    {
      id: 'compliance',
      title: '5. Compliance',
      blocks: [{ t: 'p', text: 'We comply with applicable child safety laws and regulations.' }],
    },
    {
      id: 'contact',
      title: '6. Child safety contact',
      blocks: [
        {
          t: 'ul',
          items: [`**${SITE.company}**`, SITE.postalAddress, `**Email:** ${SITE.supportEmail}`],
        },
        { t: 'p', text: 'You can also use our [Contact Us](/contact) page.' },
      ],
    },
  ],
}
