import FeatureRow from '../components/FeatureRow'
import { chatRow, mapRow, safetyRow } from './featureRows'

/** Map / chat / safety rows (between the comparison and the testimonial). */
export default function Features() {
  return (
    <section id="features" className="flex flex-col gap-20 py-20 lg:gap-[180px] lg:pb-[180px] lg:pt-[120px]">
      <FeatureRow row={mapRow} />
      <FeatureRow row={chatRow} />
      <FeatureRow row={safetyRow} />
    </section>
  )
}
