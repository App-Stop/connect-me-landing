import { Fragment } from 'react'
import { Link } from 'react-router-dom'

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g

/** Tiny inline renderer for legal copy: **bold** and [label](url). Internal links ("/…") use the router. */
export default function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
        if (link) {
          const [, label, url] = link
          return url.startsWith('/') ? (
            <Link key={i} to={url}>
              {label}
            </Link>
          ) : (
            <a key={i} href={url}>
              {label}
            </a>
          )
        }
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}
