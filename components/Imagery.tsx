import type { ReactNode } from 'react'

export interface Proof { value: string; label: string }

/** Wide image pause with an optional outlined proof box overlapping its lower edge. */
export function ImageBand({ src, alt, proof, side = 'left' }: { src: string; alt: string; proof?: Proof; side?: 'left' | 'right' }) {
  return (
    <figure className="cg-band" data-side={side} data-proof={proof ? '' : undefined}>
      <img src={src} alt={alt} width={1600} height={1067} loading="lazy" decoding="async" />
      {proof && (
        <figcaption className="cg-proof">
          <span className="cg-proof-value">{proof.value}</span>
          <span className="cg-proof-label">{proof.label}</span>
        </figcaption>
      )}
    </figure>
  )
}

/** Image beside text; `flip` puts the image on the right. Stacks below 900px. */
export function MediaRow({ src, alt, flip, children }: { src: string; alt: string; flip?: boolean; children: ReactNode }) {
  return (
    <div className="cg-media-row" data-flip={flip || undefined}>
      <figure className="cg-media-img">
        <img src={src} alt={alt} width={1600} height={1067} loading="lazy" decoding="async" />
      </figure>
      <div className="cg-media-text">{children}</div>
    </div>
  )
}
