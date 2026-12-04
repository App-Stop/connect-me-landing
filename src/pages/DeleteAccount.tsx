import { Link } from 'react-router-dom'
import PageLayout from '../components/page/PageLayout'
import { Callout, Card, Cards, ContactValue, MailIcon, Section } from '../components/page/blocks'
import { SITE, mailto } from '../config/site'

const steps = [
  { title: 'Open Delete account', body: <>In the Connect Me app, open your profile settings and choose <b>Delete account</b>.</> },
  { title: 'Confirm you’re sure', body: 'A pop-up asks “Are you sure?” and tells you a code will be sent to your email. Confirm to continue.' },
  {
    title: 'Enter the code from your email',
    body: 'We send a “Confirm account deletion” email to the address on your account. Enter the code in the app. It is valid for 10 minutes and is separate from your login code. If you didn’t ask to delete your account, don’t share the code.',
  },
  {
    title: 'Tell us why, then confirm',
    body: (
      <>
        Choose a reason (<i>I’m not finding the right people</i>, <i>I’m taking a break</i>, <i>I had a bad experience</i>,{' '}
        <i>The app is not working well for me</i> or <i>Other</i>), add a short note if you like (required for <i>Other</i>), and confirm.
        You are signed out on every device and receive a “Your account was deleted” email.
      </>
    ),
  },
]

export default function DeleteAccount() {
  return (
    <PageLayout
      title="Account Deletion Guide"
      eyebrow="Account & data"
      heading={
        <>
          Delete your <span className="text-accent">account</span>
        </>
      }
      intro="You can delete your Connect Me account yourself, from inside the app, in a couple of minutes. This guide walks through the steps and explains what happens to your information."
    >
      <Section id="before" title="Before you delete">
        <Callout>
          <p>
            <b>Deleting your account does not cancel a ConnectMe+ subscription.</b> Subscriptions are billed by Apple or Google, and we cannot cancel them for you. If you have one, cancel it first (see <a href="#subscription">Cancel your subscription</a>) or the store will keep charging you.
          </p>
          <p>
            Deleting your account <b>cannot be undone</b>. You will lose your profile, your connections and your date history.
          </p>
        </Callout>
      </Section>

      <Section id="steps" title="How to delete your account in the app">
        <p>Account deletion needs a one-time code sent to your email, so nobody can delete your account just by picking up your unlocked phone.</p>
        <ol className="mt-6 flex flex-col gap-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-white/10 bg-white/[0.04] py-5 pl-[72px] pr-6 sm:pl-[84px]">
              <span className="absolute left-4 top-5 grid size-10 place-items-center rounded-full bg-brand-b text-lg font-bold text-white sm:left-6">{i + 1}</span>
              <b className="block text-[19px]">{s.title}</b>
              <span className="mt-1 block text-[16.5px] leading-[1.55] text-white/70">{s.body}</span>
            </li>
          ))}
        </ol>
        <p>If the verification window runs out, the app asks you to verify your email again. If you stop part-way, nothing is deleted and your account stays as it was.</p>
      </Section>

      <Section id="what-happens" title="What happens when you delete">
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] px-7 pb-6 pt-1">
            <h3>Right away</h3>
            <ul className="bullets">
              <li>Your account is deactivated and you are signed out of every device.</li>
              <li>Push notification tokens linked to your account are removed, so you stop getting notifications.</li>
              <li>Your profile no longer appears on the map or in discovery.</li>
              <li>Your connections are removed, and any pending requests and date plans are cancelled.</li>
              <li>Upcoming dates are cancelled and the other person is told. A live “join me” broadcast ends.</li>
              <li>Other people see your past chats and dates as <b>“Unknown user”</b>, with no name, photo or profile details.</li>
            </ul>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] px-7 pb-6 pt-1">
            <h3>What may be kept</h3>
            <ul className="bullets">
              <li>Messages you sent stay in the conversation history of the person you were chatting with, shown as “Unknown user”.</li>
              <li>A deactivated record of your account and activity, not visible to other users, kept for safety, abuse prevention, legal obligations and dispute resolution.</li>
              <li>Records of reports made about or by you, and the reason you gave for leaving.</li>
              <li>Subscription and purchase records, as required for billing and accounting.</li>
            </ul>
          </div>
        </div>
        <p>
          How long information is kept is explained in the <Link to="/privacy#retention">retention section of our Privacy Policy</Link>. To ask for remaining personal information to be removed, see <a href="#no-app-access">Request deletion without the app</a>.
        </p>
      </Section>

      <Section id="subscription" title="Cancel your subscription">
        <p>If you subscribed to ConnectMe+, cancel it in the store you bought it from:</p>
        <ul className="bullets">
          <li>
            <b>iPhone / iPad (App Store):</b> open <b>Settings</b>, tap your name, then <b>Subscriptions</b>, choose Connect Me and tap <b>Cancel Subscription</b>.
          </li>
          <li>
            <b>Android (Google Play):</b> open the <b>Google Play Store</b>, tap your profile picture, then <b>Payments &amp; subscriptions → Subscriptions</b>, choose Connect Me and tap <b>Cancel subscription</b>.
          </li>
        </ul>
        <p>If you sign up again later with the same email address, you can restore your subscription from inside the app.</p>
      </Section>

      <Section id="no-app-access" title="Request deletion without the app">
        <p>
          Can’t open the app or no longer have your phone? Email us from the address registered on your account with the subject <b>“Delete my account”</b>, or use the <Link to="/contact">contact form</Link>. We will verify that the request comes from you before we act on it.
        </p>
        <Cards>
          <Card icon={<MailIcon />} title="Email us">
            <ContactValue value={SITE.supportEmail} href={mailto(SITE.supportEmail, 'Delete my account')} />
          </Card>
        </Cards>
      </Section>

      <Section id="come-back" title="Changed your mind later?">
        <p>
          A deleted account can’t be reopened. You are welcome to create a new account with the same email address, but it starts from scratch: a brand-new profile, onboarding from the beginning and none of your old data, connections or chats.
        </p>
      </Section>

      <Section title="Still need help?">
        <p>
          Visit our <Link to="/contact">Contact Us</Link> page. See also our <Link to="/privacy">Privacy Policy</Link> and <Link to="/terms">Terms and Conditions</Link>.
        </p>
      </Section>
    </PageLayout>
  )
}
