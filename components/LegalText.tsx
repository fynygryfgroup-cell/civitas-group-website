import type { ReactNode } from 'react'

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.-]*\w)/g

/** Renders template text verbatim, linking URLs and email addresses. */
export default function LegalText({ text: raw }: { text: string }) {
  // Inline `code` marks in the templates are formatting residue; show the text plainly.
  const text = raw.replace(/`([^`]+)`/g, '$1')
  const parts: ReactNode[] = []
  let i = 0
  for (const m of text.matchAll(TOKEN)) {
    const [tok] = m
    const at = m.index ?? 0
    if (at > i) parts.push(text.slice(i, at))
    const md = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(tok)
    if (tok.startsWith('**')) parts.push(tok.slice(2, -2))
    else if (md) parts.push(<a key={at} href={md[2]} className="cg-link">{md[1]}</a>)
    else {
      const url = tok.replace(/[.,;]+$/, '')
      const href = url.includes('@') && !url.startsWith('http') ? `mailto:${url}` : url
      parts.push(<a key={at} href={href} className="cg-link">{url}</a>)
      if (url.length < tok.length) parts.push(tok.slice(url.length))
    }
    i = at + tok.length
  }
  if (i < text.length) parts.push(text.slice(i))
  return <>{parts}</>
}
