import { icons } from '../assets/icons'
import SectionLink from './SectionLink'

type Props = {
  label?: string
  /** "solid" = red gradient pill, "outline" = white 1px border (red section) */
  variant?: 'solid' | 'outline'
  /** show the Apple + Play Store glyphs after the label */
  storeIcons?: boolean
  /** "md" = 56px tall (nav), "lg" = 64px tall (feature rows) */
  size?: 'md' | 'lg'
  href?: string
  className?: string
}

export default function JoinButton({
  label = 'Join the waitlist',
  variant = 'solid',
  storeIcons = false,
  size = 'md',
  href = '#waitlist',
  className = '',
}: Props) {
  const base =
    'inline-flex shrink-0 items-center justify-center gap-2.5 rounded-[30px] px-6 btn-lift font-[590] text-white lg:px-8 text-base lg:text-[20px] leading-[1.2]'
  const sizes = size === 'lg' ? 'py-3.5 lg:py-5' : 'py-3 lg:py-4'
  const variants =
    variant === 'solid'
      ? 'bg-brand-b hover:brightness-110'
      : 'border border-snow hover:bg-white/10'

  return (
    <SectionLink hash={href} className={`${base} ${sizes} ${variants} ${className}`}>
      <span>{label}</span>
      {storeIcons && (
        <>
          <img src={icons.apple} alt="" className="size-5 lg:size-6" />
          <img src={icons.playStore} alt="" className="size-5 lg:size-6" />
        </>
      )}
    </SectionLink>
  )
}
