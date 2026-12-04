import type { ReactNode } from 'react'
import { useEffect } from 'react'
import Header from '../Header'
import Footer from '../Footer'
import useReveal from '../../lib/useReveal'
import useDesignScale from '../../lib/useDesignScale'
import useSmoothScroll from '../../lib/useSmoothScroll'

type Props = {
  /** browser tab title */
  title: string
  eyebrow: string
  heading: ReactNode
  intro: string
  /** small grey line under the intro */
  meta?: string
  children: ReactNode
}

/**
 * Shared shell for the reading pages. The header and footer are wrapped in the same scaled
 * `.design-canvas` as the landing page, so they look exactly like the home page at every width;
 * only the article text stays at a normal reading size.
 */
export default function PageLayout({ title, eyebrow, heading, intro, meta, children }: Props) {
  useDesignScale()
  useSmoothScroll()
  useReveal()
  useEffect(() => {
    const previous = document.title
    document.title = `${title} – Connect Me`
    return () => {
      document.title = previous
    }
  }, [title])

  return (
    <div className="relative">
      <div className="design-canvas relative">
        <Header />
      </div>
      <main>
        <section className="relative overflow-hidden bg-[radial-gradient(900px_420px_at_88%_0%,rgba(240,61,61,0.3),transparent_70%),radial-gradient(700px_360px_at_0%_100%,rgba(60,12,12,0.9),transparent_70%)] px-5 pb-14 pt-[120px] sm:px-8 lg:px-[160px] lg:pb-[72px] lg:pt-[170px]">
          <div className="mx-auto max-w-[1000px]">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[15px] font-[590] text-snow">
              <i className="size-2 rounded-full bg-accent shadow-[0_0_12px_#f03d3d]" />
              {eyebrow}
            </span>
            <h1 className="text-[40px] font-[860] leading-[1.05] tracking-[-0.03em] sm:text-[56px] lg:text-[72px]">{heading}</h1>
            <p className="mt-5 max-w-[720px] text-[17px] leading-[1.5] text-white/70 lg:text-[22px]">{intro}</p>
            {meta && <p className="mt-5 text-sm text-muted">{meta}</p>}
          </div>
        </section>

        <div className="page-prose px-5 pb-24 pt-2 sm:px-8 lg:px-[160px] lg:pb-[120px]">
          <div className="mx-auto max-w-[1000px]">{children}</div>
        </div>
      </main>
      <div className="design-canvas">
        <Footer />
      </div>
    </div>
  )
}
