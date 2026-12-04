import { SITE } from '../config/site'
import type { LegalDocData } from './types'

/*
 * Source: connect-me-mobileapp docs/terms-and-conditions-draft.md
 * Still open before publishing (not shown on the page):
 *  - confirm subscription renewal / cancellation / refund wording against the live Apple and Google setup
 *  - confirm the in-app deletion flow and that deletion does not cancel store subscriptions
 *  - liability cap (US$100 / 12 months) and governing law (Wyoming, from the LLC address) are assumptions: have counsel confirm
 *  - counsel review: eligibility, content license, safety language, disclaimers, liability limits, indemnity,
 *    governing law and dispute terms (arbitration / class-action waiver only if reviewed and permitted)
 */
export const terms: LegalDocData = {
  title: 'Terms and Conditions',
  eyebrow: 'Legal',
  intro: 'The rules for using Connect Me. Please read them before you create an account.',
  preamble: [
    {
      t: 'p',
      text: `These Terms and Conditions (“Terms”) govern your access to and use of the Connect Me mobile application and related services (the “Service”), operated by **${SITE.company}** (“Connect Me,” “we,” “us,” or “our”). By creating an account or using the Service, you agree to these Terms and our [Privacy Policy](/privacy). If you do not agree, do not use the Service.`,
    },
    { t: 'p', text: `**Company contact:** ${SITE.company}, ${SITE.postalAddress}, ${SITE.supportEmail}` },
  ],
  sections: [
    {
      id: 'eligibility',
      title: '1. Eligibility',
      blocks: [
        {
          t: 'p',
          text: 'You must be at least 18 years old and legally able to enter into a binding agreement to use Connect Me. By using the Service, you confirm that you meet these requirements. We may suspend or close an account if we reasonably believe this is not true.',
        },
      ],
    },
    {
      id: 'account',
      title: '2. Your account',
      blocks: [
        {
          t: 'p',
          text: 'You must provide accurate information, keep your account details current, and protect access to your device and sign-in codes. You are responsible for activity on your account, except where applicable law says otherwise. Do not share verification codes or impersonate another person.',
        },
        {
          t: 'p',
          text: 'One person may use only the account permitted by our account rules. You may not sell, rent, transfer, or give another person access to your account.',
        },
      ],
    },
    {
      id: 'service',
      title: '3. The Service',
      blocks: [
        {
          t: 'p',
          text: 'Connect Me helps adults discover profiles, express dating intentions, connect, communicate, and arrange dates. Features may include profiles, approximate location-based discovery, requests, messaging, photo sharing, notifications, optional face verification, AI-assisted writing suggestions, and paid subscriptions. We may add, change, suspend, or discontinue features, subject to applicable law.',
        },
        {
          t: 'p',
          text: 'The Service may show people based on your location and preferences. Location-based discovery is not a guarantee of a match, a person’s location, availability, identity, or compatibility. If you grant location permission, you authorize the app to use your device location for discovery and related location features. The app indicates that your approximate location may be visible to other Connect Me members.',
        },
      ],
    },
    {
      id: 'content',
      title: '4. Your content and conduct',
      blocks: [
        {
          t: 'p',
          text: 'You are responsible for the information, photos, messages, and other material you submit or share (“User Content”). You must have the rights and permissions needed to submit it. Your User Content must be truthful where it concerns you and must not violate another person’s rights or these Terms.',
        },
        {
          t: 'p',
          text: 'You grant Connect Me a worldwide, non-exclusive, royalty-free license to host, store, reproduce, adapt as technically necessary, display, and transmit your User Content only as needed to operate, secure, and provide the Service. This license ends when the content is deleted from the Service, except for copies retained in backups or records where legally or operationally necessary. This license does not transfer ownership of your content to us.',
        },
        { t: 'p', text: 'You agree not to:' },
        {
          t: 'ul',
          items: [
            'use the Service if you are under 18, create a false identity, or misrepresent your age or other material profile information;',
            'harass, threaten, stalk, exploit, discriminate against, or harm another person;',
            'share another person’s private information, intimate images, or content without permission;',
            'use the Service for scams, spam, commercial solicitation, or unlawful activity;',
            'upload malware, interfere with the Service, scrape or collect member information, or bypass security or access controls;',
            'use another member’s content, photos, or profile outside the Service without permission; or',
            'manipulate, reverse engineer, or misuse the Service except where applicable law does not allow that restriction.',
          ],
        },
      ],
    },
    {
      id: 'safety',
      title: '5. Member interactions and safety',
      blocks: [
        {
          t: 'p',
          text: 'You are responsible for your interactions with other members, online and in person. Connect Me does not guarantee that members are who they claim to be, that profile information is accurate, or that a meeting will be safe. Use good judgment, protect your personal information, and take appropriate precautions before meeting someone.',
        },
        {
          t: 'p',
          text: 'The optional face-verification badge is a trust signal based on an on-device photo and liveness comparison. It is not a government-ID check, background check, or guarantee of a member’s identity or conduct.',
        },
        {
          t: 'p',
          text: 'You can block or report members in the Service. We may review reports and take action, but we are not required to monitor every interaction or piece of content. The Service is not an emergency service. Contact local emergency services if you or someone else is in immediate danger.',
        },
      ],
    },
    {
      id: 'ai',
      title: '6. AI-assisted writing',
      blocks: [
        {
          t: 'p',
          text: 'The optional AI writing feature may generate, rewrite, or shorten a message draft based on text or a topic you submit. AI-generated text may be inaccurate, inappropriate, or unsuitable. Review and edit every suggestion before using it. The feature does not send a message unless you choose to send it through the chat.',
        },
      ],
    },
    {
      id: 'subscriptions',
      title: '7. Subscriptions and payments',
      blocks: [
        {
          t: 'p',
          text: 'Some features may require a paid subscription. The applicable price, billing period, and subscription terms are shown before purchase and are handled by the Apple App Store or Google Play, as applicable. A subscription may automatically renew unless you cancel it through the relevant store before the renewal date, subject to that store’s rules. The store’s purchase terms govern billing, renewal, refunds, and cancellation where applicable.',
        },
        {
          t: 'p',
          text: 'You can manage or cancel a subscription through the store account used to purchase it. Deleting your Connect Me account does not cancel a store subscription. Restore-purchase availability and subscription access are subject to store and account verification rules.',
        },
      ],
    },
    {
      id: 'privacy',
      title: '8. Privacy',
      blocks: [
        {
          t: 'p',
          text: 'Our [Privacy Policy](/privacy) explains how we collect, use, disclose, and retain information. By using the Service, you acknowledge that information will be handled as described in that Policy.',
        },
      ],
    },
    {
      id: 'ip',
      title: '9. Intellectual property',
      blocks: [
        {
          t: 'p',
          text: 'The Service, including its software, design, branding, and materials other than User Content, is owned by or licensed to Connect Me and is protected by intellectual-property laws. We grant you a limited, personal, non-exclusive, non-transferable, revocable license to use the Service for its intended purpose, subject to these Terms.',
        },
        {
          t: 'p',
          text: 'If you send us suggestions or feedback, you allow us to use them to improve the Service without compensation or obligation to you, to the extent permitted by law.',
        },
      ],
    },
    {
      id: 'termination',
      title: '10. Reports, enforcement, and termination',
      blocks: [
        {
          t: 'p',
          text: 'You may stop using the Service at any time and request account deletion through the in-app account-deletion flow. We may remove content, restrict features, suspend, or terminate an account when reasonably necessary to protect members, investigate suspected violations, comply with law, or protect the Service. Where appropriate and legally permitted, we will provide notice or an opportunity to appeal.',
        },
        {
          t: 'p',
          text: 'On account deletion or termination, your right to use the Service ends. Some information may remain for the period and purposes described in the Privacy Policy or as required or permitted by law.',
        },
      ],
    },
    {
      id: 'disclaimers',
      title: '11. Disclaimers',
      blocks: [
        {
          t: 'p',
          text: 'To the extent permitted by applicable law, the Service is provided “as is” and “as available.” We do not promise uninterrupted or error-free operation, successful matches, accurate member-provided information, or a particular result from using the Service. Nothing in these Terms excludes a warranty or right that cannot legally be excluded.',
        },
      ],
    },
    {
      id: 'liability',
      title: '12. Limitation of liability',
      blocks: [
        {
          t: 'p',
          text: `To the extent permitted by applicable law, **${SITE.company}** will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for loss of profits, data, goodwill, or business opportunities arising from your use of the Service.`,
        },
        {
          t: 'p',
          text: 'To the extent permitted by applicable law, our total liability for claims relating to the Service will not exceed the greater of **US$100** or the amount you paid us for the Service in the **12** months before the event giving rise to the claim. These limits do not apply where prohibited by law, or to liability that cannot legally be limited.',
        },
      ],
    },
    {
      id: 'indemnity',
      title: '13. Indemnity',
      blocks: [
        {
          t: 'p',
          text: `To the extent permitted by law, you agree to compensate **${SITE.company}** for third-party claims, liabilities, and reasonable costs arising from your unlawful use of the Service or your material breach of these Terms. This section does not apply where prohibited by applicable law.`,
        },
      ],
    },
    {
      id: 'law',
      title: '14. Governing law and disputes',
      blocks: [
        {
          t: 'p',
          text: 'These Terms are governed by the laws of the **State of Wyoming, United States**, without regard to conflict-of-law rules. The state and federal courts located in **Wyoming** will have jurisdiction, subject to any mandatory consumer protections or dispute-resolution rights in your place of residence.',
        },
      ],
    },
    {
      id: 'changes',
      title: '15. Changes to these Terms',
      blocks: [
        {
          t: 'p',
          text: 'We may update these Terms from time to time. We will post the revised Terms and update the “Last updated” date. If a change materially affects your rights, we will provide additional notice when required by law. Continued use after the effective date of revised Terms means you accept them, to the extent permitted by law.',
        },
      ],
    },
    {
      id: 'general',
      title: '16. General',
      blocks: [
        {
          t: 'p',
          text: 'If any part of these Terms is found unenforceable, the remaining provisions continue to apply to the extent allowed by law. Our failure to enforce a provision is not a waiver. You may not assign these Terms without our written consent; we may assign them as part of a merger, reorganization, or transfer of the Service, subject to applicable law. These Terms and the Privacy Policy form the agreement between you and us about the Service, except where additional terms apply to a specific feature or purchase.',
        },
      ],
    },
    {
      id: 'contact',
      title: '17. Contact',
      blocks: [
        { t: 'p', text: 'Questions about these Terms:' },
        {
          t: 'ul',
          items: [`**${SITE.company}**`, `**Email:** ${SITE.supportEmail}`, `**Postal address:** ${SITE.postalAddress}`],
        },
        { t: 'p', text: 'You can also use our [Contact Us](/contact) page.' },
      ],
    },
  ],
}
