import FeatureItem from '../components/FeatureItem'
import { icons } from '../assets/icons'
import { reveal } from '../lib/reveal'

const others = [
  'Infinite superficial swipe decks',
  'Weeks of dry texting that fizzles out',
  'Vague bios, endless guessing & games',
  'Zero in-date safety or emergency share',
  'Non-existent; must match days in advance',
]

const ours = [
  { icon: icons.globe, text: 'Real-time GPS interactive social map' },
  { icon: icons.intentionsTrio, text: '3 color-coded intentions upfront' },
  { icon: icons.cheers, text: 'Structured date proposals at curated venues' },
  { icon: icons.users, text: 'Mutual "Dated" verified profile badges' },
  { icon: icons.broadcast, text: 'Activity broadcast ("Join me tonight")' },
]

function Column({ title, children, dim }: { title: string; children: React.ReactNode; dim?: boolean }) {
  return (
    <div className={`flex flex-1 flex-col gap-6 lg:gap-[30px] ${dim ? 'opacity-60' : ''}`}>
      <h2 {...reveal()} className="text-[40px] font-[860] leading-[1.2] sm:text-[64px]">{title}</h2>
      <ul className="flex flex-col gap-5 lg:gap-[30px]">{children}</ul>
    </div>
  )
}

export default function Comparison() {
  return (
    <section id="why" className="bg-maroon">
      <div className="mx-auto flex max-w-[1920px] flex-col gap-14 px-5 py-20 sm:px-8 lg:flex-row lg:gap-[60px] lg:px-[160px] lg:py-[200px]">
        <Column title="Others" dim>
          {others.map((t, i) => (
            <FeatureItem key={t} icon={icons.xCircle} {...reveal('left', 100 + i * 90)}>
              {t}
            </FeatureItem>
          ))}
        </Column>
        <Column title="Connect Me">
          {ours.map((o, i) => (
            <FeatureItem key={o.text} icon={o.icon} {...reveal('right', 100 + i * 90)}>
              {o.text}
            </FeatureItem>
          ))}
        </Column>
      </div>
    </section>
  )
}
