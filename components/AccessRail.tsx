import { FRAME } from '@/lib/frame'

/** Right rail: seven equal structural slots mirroring the left rail. */
export default function AccessRail() {
  return (
    <aside className="cg-rail cg-rail-right" aria-hidden="true">
      {Array.from({ length: FRAME.railSlots }, (_, i) => (
        <span key={i} className="cg-rail-slot" />
      ))}
    </aside>
  )
}
