"use client"
import { useState } from 'react'

export interface Layer { id: string; name: string; tag: string; title: string; body: string }

/** Method diagram: Ceiling over Exchange over Floor; each layer expands in place. */
export default function LayerDiagram({ layers }: { layers: Layer[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="cg-layers">
      {layers.map((l) => {
        const isOpen = open === l.id
        return (
          <div key={l.id} className="cg-layer" data-layer={l.id} data-open={isOpen || undefined}>
            <button type="button" className="cg-layer-head" aria-expanded={isOpen} aria-controls={`layer-${l.id}`} onClick={() => setOpen(isOpen ? null : l.id)}>
              <span className="cg-layer-name">{l.name}</span>
              <span className="cg-layer-tag">{l.tag}</span>
              <span aria-hidden="true" className="cg-layer-toggle">{isOpen ? '\u2212' : '+'}</span>
            </button>
            <div id={`layer-${l.id}`} className="cg-layer-body" hidden={!isOpen}>
              <h3 className="cg-header-md">{l.title}</h3>
              <p className="cg-body-md">{l.body}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
