import { icons } from '../assets/icons'
import FeatureRow from '../components/FeatureRow'
import { reveal } from '../lib/reveal'
import { privacyRow, verifiedRow } from './featureRows'

export default function Testimonial() {
  return (
    <>
      <section className="bg-maroon">
        <div className="mx-auto flex max-w-[1920px] flex-col gap-10 px-5 pt-20 sm:px-8 lg:h-[817px] lg:flex-row lg:items-center lg:gap-[145px] lg:px-[160px] lg:pt-0">
          <div {...reveal()} className="flex flex-col items-start gap-10 lg:w-[790px] lg:shrink-0 lg:gap-[60px]">
            <div className="flex flex-col gap-6 lg:gap-[30px]">
              <div className="flex flex-col gap-4 lg:gap-5">
                <img src={icons.quotes} alt="" className="size-14 lg:size-20" />
                <blockquote className="text-[28px] font-[590] leading-[1.2] sm:text-[40px] lg:text-[48px]">
                  We met at an intimate speakeasy just 2 hours after connecting on the map. No two weeks of 'how was
                  your day' texting. We've been married for 2 months now!
                </blockquote>
              </div>
              <p className="text-lg leading-[1.2] lg:text-[24px]">Lucia &amp; Jason, married in July, 2026</p>
            </div>
            <a
              href="#"
              className="inline-flex items-center rounded-[30px] bg-brand-b px-8 py-3 text-base font-[590] btn-lift leading-[1.2] hover:brightness-110 lg:py-4 lg:text-[20px]"
            >
              Read More Stories
            </a>
          </div>
          <div {...reveal('right', 150)} className="relative mx-auto w-full max-w-[665px] lg:h-[817px] lg:w-[665px] lg:shrink-0">
            <img
              src="/images/testimonial-couple.webp"
              alt="Lucia and Jason embracing"
              className="w-full lg:absolute lg:left-[-86px] lg:top-0 lg:h-[818px] lg:w-[837px] lg:max-w-none"
            />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-20 py-20 lg:gap-1 lg:pb-[225px] lg:pt-[180px]">
        <FeatureRow row={verifiedRow} />
        <FeatureRow row={privacyRow} />
      </section>
    </>
  )
}
