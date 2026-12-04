export type Block =
  | { t: 'p'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[] }

export type Section = { id: string; title: string; blocks: Block[] }

export type LegalDocData = {
  title: string
  /** shown above the page heading */
  eyebrow: string
  intro: string
  /** small grey line under the intro; defaults to the effective / last-updated dates from config */
  meta?: string
  /** paragraphs shown before section 1 */
  preamble: Block[]
  sections: Section[]
}
