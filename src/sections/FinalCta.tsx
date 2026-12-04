import WaitlistForm from '../components/WaitlistForm'
import { reveal } from '../lib/reveal'

export default function FinalCta() {
  return (
    <section className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-[160px]">
      <div {...reveal()} className="relative flex flex-col overflow-hidden rounded-[40px] bg-brand-l px-6 pt-12 sm:px-12 lg:h-[558px] lg:flex-row lg:items-center lg:rounded-[100px] lg:p-20">
        <div {...reveal('up', 200)} className="relative z-10 flex flex-col gap-9 lg:w-[850px]">
          <div className="flex flex-col gap-5">
            <h2 className="text-[40px] font-[860] leading-[1.2] sm:text-[64px] lg:text-[80px]">
              Your next great date
              <br />
              starts here.
            </h2>
            <p className="text-lg font-[590] leading-7 lg:text-[24px] lg:leading-8">
              Join the waitlist. Get early access and more every day.
            </p>
          </div>
          <WaitlistForm tone="glass" emailWidth={380} />
        </div>
        <img
          src="/images/cta-hand-phone.webp"
          alt="Hand holding a phone showing a Connect Me profile"
          {...reveal('right', 350)}
          className="pointer-events-none relative -mb-24 mt-6 w-full max-w-[560px] self-center lg:absolute lg:left-[916px] lg:top-[26px] lg:mb-0 lg:mt-0 lg:h-[532px] lg:w-[684px] lg:max-w-none"
        />
      </div>
    </section>
  )
}
