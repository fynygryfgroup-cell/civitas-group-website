import LegalText from './LegalText'
import { anchor, readLegalDoc } from '@/lib/legal'

/** Renders a Brand Center legal master verbatim inside the centred column. */
export default function LegalDocument({ file }: { file: string }) {
  return (
    <section className="cg-legal">
      {readLegalDoc(file).map((b, i) => {
        switch (b.type) {
          case 'h2':
            return <h2 key={i} id={b.id} className="cg-legal-h2"><LegalText text={b.text} /></h2>
          case 'h3':
            return <h3 key={i} id={b.id} className="cg-legal-h2"><LegalText text={b.text} /></h3>
          case 'meta':
            return <p key={i} className="cg-legal-meta">{b.text}</p>
          case 'p':
            return <p key={i} className="cg-body-md"><LegalText text={b.text} /></p>
          case 'ul':
            return <ul key={i} className="cg-bullets">{b.items.map((t, j) => <li key={j} className="cg-body-md"><LegalText text={t} /></li>)}</ul>
          case 'toc':
            return (
              <ol key={i} className="cg-legal-toc">
                {b.items.map((t) => <li key={t}><a href={`#${anchor(t)}`} className="cg-link">{t}</a></li>)}
              </ol>
            )
          case 'table':
            return (
              <div key={i} className="cg-legal-table">
                <table>
                  <tbody>
                    {b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => (j === 0 ? <th key={k}>{c}</th> : <td key={k}>{c}</td>))}</tr>)}
                  </tbody>
                </table>
              </div>
            )
        }
      })}
    </section>
  )
}
