import { Bullets, Paras, StatusBadge, type BadgeTone } from './ui'

export interface Product {
  name: string
  status: { label: string; tone: BadgeTone }[]
  failure: string
  body: string[]
  bullets?: string[]
}

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="cg-product">
      <h4 className="cg-product-name">{p.name}</h4>
      <div className="cg-badges">{p.status.map((s) => <StatusBadge key={s.label} label={s.label} tone={s.tone} />)}</div>
      <p className="cg-failure"><span className="cg-key">Failure mode it answers</span>{p.failure}</p>
      <Paras items={p.body} />
      {p.bullets && <Bullets items={p.bullets} />}
    </article>
  )
}
