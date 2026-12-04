type Props = React.LiHTMLAttributes<HTMLLIElement> & {
  icon: string
  children: React.ReactNode
}

/** 40px icon + 24/32 semibold label, gap 20 (Figma feature list row). */
export default function FeatureItem({ icon, children, ...rest }: Props) {
  return (
    <li {...rest} className="flex items-center gap-3 lg:gap-5">
      <img src={icon} alt="" className="size-7 shrink-0 lg:size-10" />
      <span className="text-lg font-[590] leading-snug lg:whitespace-nowrap lg:text-[24px] lg:leading-8">{children}</span>
    </li>
  )
}
