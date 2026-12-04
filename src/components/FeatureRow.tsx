import FeatureItem from './FeatureItem'
import JoinButton from './JoinButton'
import type { Row } from '../sections/featureRows'
import { reveal } from '../lib/reveal'

export default function FeatureRow({ row }: { row: Row }) {
  return (
    <div
      id={row.id}
      className={`mx-auto flex w-full max-w-[1920px] flex-col gap-10 px-5 sm:px-8 lg:items-center lg:gap-[145px] lg:px-[160px] ${
        row.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
      }`}
    >
      <img
        {...reveal(row.reverse ? 'right' : 'left')}
        src={row.image}
        alt={row.alt}
        className="aspect-[665/649] w-full max-w-[665px] shrink-0 rounded-[28px] bg-card object-cover lg:w-[665px] lg:rounded-[40px]"
      />
      <div className="flex flex-1 flex-col items-start gap-8 lg:gap-10">
        <h2 {...reveal('up', 100)} className="max-w-[530px] text-[40px] font-[860] leading-[1.2] sm:text-[64px]">{row.title}</h2>
        <ul className="flex flex-col gap-5 lg:gap-[30px]">
          {row.items.map((i, n) => (
            <FeatureItem key={i.text} icon={i.icon} {...reveal('up', 200 + n * 90)}>
              {i.text}
            </FeatureItem>
          ))}
        </ul>
        <div {...reveal('up', 200 + row.items.length * 90)}>
          <JoinButton storeIcons size="lg" />
        </div>
      </div>
    </div>
  )
}
