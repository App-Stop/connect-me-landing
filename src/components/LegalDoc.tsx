import PageLayout from './page/PageLayout'
import { Section } from './page/blocks'
import Rich from './page/Rich'
import { SITE } from '../config/site'
import type { Block, LegalDocData } from '../content/types'

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === 'h3') return <h3 key={i}>{b.text}</h3>
        if (b.t === 'ul')
          return (
            <ul key={i} className="bullets">
              {b.items.map((it) => (
                <li key={it}>
                  <Rich text={it} />
                </li>
              ))}
            </ul>
          )
        return (
          <p key={i}>
            <Rich text={b.text} />
          </p>
        )
      })}
    </>
  )
}

/** Renders a legal document from src/content (privacy, terms). */
export default function LegalDoc({ doc }: { doc: LegalDocData }) {
  return (
    <PageLayout
      title={doc.title}
      eyebrow={doc.eyebrow}
      heading={doc.title}
      intro={doc.intro}
      meta={doc.meta ?? `Effective date: ${SITE.effectiveDate} · Last updated: ${SITE.lastUpdated}`}
    >
      {SITE.isDraft && (
        <div role="note" className="mt-6 rounded-3xl border border-amber-400/40 bg-amber-400/10 px-6 py-4 text-[15px] leading-relaxed text-amber-100">
          <b className="!text-amber-100">Draft for product and legal review.</b> Do not publish until every bracketed item is
          completed and counsel has reviewed this page. Set <code>isDraft</code> to <code>false</code> in{' '}
          <code>src/config/site.ts</code> to hide this notice.
        </div>
      )}

      <div className="mt-8">
        <Blocks blocks={doc.preamble} />
      </div>

      <nav aria-label="Contents" className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] px-7 py-6">
        <b className="mb-2.5 block text-[15px] uppercase tracking-[0.04em] !text-muted">Contents</b>
        <ol className="columns-1 gap-8 sm:columns-2">
          {doc.sections.map((s) => (
            <li key={s.id} className="my-1.5 break-inside-avoid !text-[16px]">
              <a href={`#${s.id}`} className="!text-snow !no-underline hover:!text-[#ff8585]">
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {doc.sections.map((s) => (
        <Section key={s.id} id={s.id} title={s.title}>
          <Blocks blocks={s.blocks} />
        </Section>
      ))}
    </PageLayout>
  )
}
