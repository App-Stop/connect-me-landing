import FeatureItem from '../components/FeatureItem'
import JoinButton from '../components/JoinButton'
import { icons } from '../assets/icons'
import { reveal } from '../lib/reveal'

const intentions = [
  {
    key: 'casual',
    title: 'Casual Dating',
    badge: icons.badgeCasualLg,
    gradient: 'text-gradient-casual',
    text: 'Take things slow and see where it goes. Meet new people, enjoy great dates, and let the connection unfold naturally.',
    pos: 'lg:left-[876px] lg:top-[418px]',
    textW: 'sm:w-[269px]',
  },
  {
    key: 'serious',
    title: 'Serious Dating',
    badge: icons.badgeDatingLg,
    gradient: 'text-gradient-brand',
    text: "Find someone who's ready to build something real. Connect with people looking for meaningful, long-term relationships.",
    pos: 'lg:left-[1362px] lg:top-[145px]',
    textW: 'sm:w-[280px]',
  },
  {
    key: 'hookup',
    title: 'Hookup',
    badge: icons.badgeHookupLg,
    gradient: 'text-gradient-hookup',
    text: 'Keep it light and fun with no strings attached. Meet people who are looking for spontaneous, no-pressure encounters. (18+)',
    pos: 'lg:left-[1362px] lg:top-[691px]',
    textW: 'sm:w-[273px]',
  },
]

const dropdown = [
  { label: 'Serious Dating', badge: icons.badgeDatingMd, checked: true },
  { label: 'Casual Dating', badge: icons.badgeCasualMd },
  { label: 'Hookup', badge: icons.badgeHookupMd },
]

function IntentionCircle({ item, index }: { item: (typeof intentions)[number]; index: number }) {
  return (
    <div
      {...reveal('zoom', 150 + index * 150)}
      className={`relative mx-auto flex size-[320px] shrink-0 flex-col items-center rounded-full bg-white pt-10 sm:size-[446px] sm:pt-[60px] lg:absolute lg:mx-0 ${item.pos}`}
    >
      <img src={item.badge} alt="" className="size-16 sm:size-20" />
      <div className={`mt-6 flex max-w-[78%] flex-col items-center gap-3 text-center sm:mt-[34px] sm:gap-5 ${item.textW}`}>
        <h3 className={`text-2xl font-bold leading-8 sm:text-[32px] ${item.gradient}`}>{item.title}</h3>
        <p className="text-base font-[510] leading-6 text-ink sm:text-[20px] sm:leading-8">{item.text}</p>
      </div>
    </div>
  )
}

export default function Intentions() {
  return (
    <section className="relative overflow-hidden bg-accent">
      <div className="relative mx-auto flex max-w-[1920px] flex-col gap-12 px-5 py-20 sm:px-8 lg:block lg:h-[1282px] lg:px-[160px] lg:py-[145px]">
        <div {...reveal()} className="flex max-w-[716px] flex-col items-start gap-[30px]">
          <div className="flex flex-col gap-4">
            <h2 className="text-[40px] font-[860] leading-[1.2] sm:text-[64px]">Date the way you like</h2>
            <p className="text-lg leading-7 lg:text-[24px] lg:leading-8">
              Never guess what they want, date seriously, casually or maybe it’s that time of the month, you just
              wanna hookup
            </p>
          </div>
          <JoinButton variant="outline" />
        </div>

        {/* Phone + intention dropdown */}
        <div {...reveal('left', 100)} className="relative mx-auto h-[620px] w-[300px] sm:h-[820px] sm:w-[388px] lg:absolute lg:left-[208px] lg:top-[437px] lg:mx-0 lg:h-[820px] lg:w-[388px]">
          <img
            src="/images/intentions-phone.webp"
            alt="Connect Me app map screen"
            className="absolute left-[10px] top-[10px] h-[600px] w-[280px] rounded-[48px] object-cover ring-[10px] ring-snow sm:h-[800px] sm:w-[368.47px] sm:rounded-[60px]"
          />
          <div className="absolute -left-4 top-[130px] flex w-[230px] flex-col gap-[19.2px] overflow-hidden animate-float rounded-[36px] border-[1.2px] border-white/[0.04] bg-[#1a1a1a]/60 p-6 shadow-[0_0_72px_rgba(0,0,0,0.5)] backdrop-blur-[12px] sm:-left-[108px] sm:top-[169px] sm:w-[261.6px]">
            <p className="text-[16.8px] leading-[1.2] text-snow/50">My Intention</p>
            {dropdown.map((d) => (
              <div key={d.label} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <img src={d.badge} alt="" className="size-6" />
                  <span className="text-[17px] leading-[1.2] text-snow sm:text-[19.2px]">{d.label}</span>
                </span>
                {d.checked && <img src={icons.checkCircle} alt="" className="size-6" />}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:contents">
          {intentions.map((i, n) => (
            <IntentionCircle key={i.key} item={i} index={n} />
          ))}
        </div>

        <ul className="flex flex-col gap-5 lg:absolute lg:left-[745px] lg:top-[995px] lg:w-[525px]">
          <FeatureItem icon={icons.magnifyingGlass} {...reveal('up', 100)}>Find people by their intentions</FeatureItem>
          <FeatureItem icon={icons.eyes} {...reveal('up', 200)}>Others can see your intentions</FeatureItem>
          <FeatureItem icon={icons.swap} {...reveal('up', 300)}>Change your intention directly from home</FeatureItem>
        </ul>
      </div>
    </section>
  )
}
