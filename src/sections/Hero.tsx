import Scaled from '../components/Scaled'
import WaitlistForm from '../components/WaitlistForm'
import { icons } from '../assets/icons'
import { reveal } from '../lib/reveal'

type Profile = { name: string; miles: number; bio: string }

const profiles: Profile[] = [
  {
    name: 'Lucia, 21',
    miles: 12,
    bio: 'Hi i am Emily and I like to read books and play video games in my freetime. Please don’t chat me for dating.',
  },
  {
    name: 'Jason, 23',
    miles: 14,
    bio: 'Hi i am Jason and I like to read books and play video games in my freetime. Please don’t chat me for dating.',
  },
]

const hobbies = ['Riding 🚴', 'Hiking ⛰️', 'Fashion 😎', 'Reading 📖']

function Chip({ children, tone = 'grey' }: { children: React.ReactNode; tone?: 'grey' | 'white' }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-[37px] border-[0.93px] border-white/[0.04] px-[13px] py-[9.28px] text-[13px] leading-[16px] ${
        tone === 'grey' ? 'bg-[#767676]/[0.06] text-mist' : 'bg-white/[0.06] text-white'
      }`}
    >
      {children}
    </span>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[11.14px] font-[590] uppercase leading-[13px] text-mist">{children}</p>
}

function ProfileCard({ p, left }: { p: Profile; left: number }) {
  return (
    <div
      className="animate-float-slow absolute top-[214px] h-[609px] w-[372.58px] overflow-hidden rounded-t-[42.32px] bg-[#1a1a1a]/60 outline outline-2 outline-white/20 backdrop-blur-[9px]"
      style={{ left, animationDelay: `${left ? -3.5 : 0}s` }}
    >
      <div
        className="absolute left-0 top-[25.61px] flex w-[373.23px] flex-col gap-[27.85px] px-6"
        style={{
          maskImage: 'linear-gradient(180deg, rgba(0,0,0,.9) 0%, rgba(0,0,0,.1) 40%)',
          WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,.9) 0%, rgba(0,0,0,.1) 40%)',
        }}
      >
        <div className="flex flex-col gap-[18.57px]">
          <div className="flex flex-col gap-[9.28px]">
            <div className="flex items-center gap-[9.28px] [filter:drop-shadow(0_0_9px_rgba(0,0,0,.6))]">
              <span className="text-[29.71px] font-[590] leading-[35px] text-snow">{p.name}</span>
              <img src={icons.sealCheckSm} alt="" className="size-[22.28px]" />
            </div>
            <div className="flex gap-[3.71px]">
              <Chip>📍{p.miles} miles away</Chip>
              <Chip>❤️‍🔥 3 common interests</Chip>
            </div>
          </div>
          <div className="flex flex-col gap-[3.71px]">
            <Label>Looking for</Label>
            <div className="flex items-center gap-[9.28px]">
              <span className="text-[14.86px] font-[590] leading-[18px] text-white">Serious Dating</span>
              <img src={icons.badgeDatingSm} alt="" className="size-[16.71px]" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[18.57px]">
          <div className="flex flex-col gap-[5.57px]">
            <Label>Bio</Label>
            <p className="text-[14.86px] leading-[18px] text-snow">{p.bio}</p>
          </div>
          <div className="flex flex-col gap-[5.57px]">
            <Label>Hobbies</Label>
            <div className="flex flex-wrap gap-[5.57px]">
              {hobbies.map((h) => (
                <Chip key={h} tone="white">
                  {h}
                </Chip>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-[5.57px]">
            <Label>Photos</Label>
            <div className="flex gap-[9.28px]">
              {[0, 1, 2].map((i) => (
                <img
                  key={i}
                  src="/images/profile-photo.webp"
                  alt=""
                  className="h-[222.74px] w-[171.83px] shrink-0 rounded-[18.57px] border-[0.93px] border-white/[0.04] object-cover"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Figma "Group 1" + "Group 2": 819 x 823 box, top-left at (952, 190) on the 1920 canvas. */
function HeroArt() {
  return (
    <Scaled w={819} h={823}>
      {profiles.map((p, i) => (
        <ProfileCard key={p.name} p={p} left={i === 0 ? 0 : 446} />
      ))}
      <img
        src="/images/hero-couple.webp"
        alt="A couple on a dinner date"
        className="absolute left-[0.13px] top-[272px] h-[551.04px] w-[818.75px] object-cover"
      />
      <img src="/images/hero-arc.png" alt="" className="absolute left-[149px] top-0 h-[429px] w-[520px]" />
    </Scaled>
  )
}

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative mx-auto max-w-[1920px] px-5 pb-[120px] pt-[120px] sm:px-8 lg:h-[1210px] lg:px-[160px] lg:pb-0 lg:pt-[180px]">
        <div className="relative z-10 flex max-w-[739px] flex-col gap-12 lg:gap-[80px]">
          <div className="flex flex-col gap-8 lg:gap-9">
            <div className="flex flex-col gap-4 lg:gap-5">
              <h1 {...reveal('up', 150)} className="text-[44px] font-[860] leading-[1.15] sm:text-[64px] lg:text-[96px] lg:leading-[1.2]">
                Stop swiping,
                <br />
                meet in <span className="text-accent">real life</span>
              </h1>
              <p {...reveal('up', 300)} className="text-lg leading-7 lg:text-[24px] lg:leading-8">
                <strong className="font-bold">Connect Me</strong> brings dating into real life. Join the waitlist for
                more requests and broadcasts every day, more date plans every week and early access.
              </p>
            </div>
            <WaitlistForm tone="light" emailWidth={340} reveal={reveal('up', 450)} />
          </div>

          <div {...reveal('up', 600)} className="flex flex-col gap-[14px]">
            <div className="flex items-center pl-1">
              {['/images/member-1.png', '/images/member-2.png', '/images/member-3.png'].map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className={`size-[46px] rounded-full object-cover ring-4 ring-[#0d0808] ${i ? '-ml-[7px]' : ''}`}
                />
              ))}
            </div>
            <p className="text-lg font-bold leading-[1.2] text-snow lg:text-[20px]">
              Join early. More connections, more possibilities.
            </p>
          </div>
        </div>

        <div {...reveal('zoom', 300)} className="relative mt-14 lg:absolute lg:left-[952px] lg:top-[190px] lg:mt-0 lg:w-[819px]">
          <HeroArt />
        </div>
      </div>

      {/* Red sweeping curve (Figma "Ellipse 265"), sits above the hero art.
          Mobile: the 1920px crop, widened. Desktop: the full 4788px path at 1:1,
          centred on the 1920 canvas so its shape never stretches on wide screens. */}
      <img
        src={icons.heroCurve}
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 z-20 w-[300%] max-w-none -translate-x-1/2 lg:hidden"
      />
      <img
        src={icons.heroCurveWide}
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-[calc(50%-2394px)] top-[268px] z-20 hidden h-[840px] w-[4788px] max-w-none lg:block"
      />
    </section>
  )
}
