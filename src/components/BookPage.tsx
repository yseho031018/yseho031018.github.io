import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { usePresence, usePresenceData } from 'motion/react'

export interface PageTurn {
  from: number
  to: number
  instant: boolean
}

interface BookPageProps {
  index: number
  total: number
  label: string
  children: ReactNode
}

// The fold starts at the bottom corner. Its upper edge catches up as the sheet settles.
// Keep the printed face stationary and reveal the next page beneath the curved edge.
function turnFrames(forward: boolean, aspectRatio: number) {
  const face: Keyframe[] = []
  const edge: Keyframe[] = []
  const paper: Keyframe[] = []
  const sign = forward ? 1 : -1
  const x = (v: number) => forward ? v : 100 - v
  for (let step = 0; step <= 32; step++) {
    const t = step / 32
    const lift = Math.sin(t * Math.PI)
    const top = 100 * (1 - t) + 6 * lift
    const bottom = 100 * (1 - t) - 12 * lift
    // Both the mask and shadow ride the same transform. The inverse transform
    // on the printed face cancels the movement without mirroring its text.
    const angle = Math.atan((bottom - top) * sign * aspectRatio / 100)
    const offset = x(top)
    face.push({
      transform: 'translateX(' + ((forward ? 100 : 0) - offset) + '%) skewX(' + -angle + 'rad)',
    })
    edge.push({
      transform: 'translateX(' + offset + '%) skewX(' + angle + 'rad)',
    })
    paper.push({ transform: `scaleX(${sign * lift})`, opacity: Math.min(1, lift * 10) })
  }
  return { face, edge, paper }
}

export function BookPage({ index, total, label, children }: BookPageProps) {
  const [present, remove] = usePresence()
  const { from, to, instant } = usePresenceData() as PageTurn
  const face = useRef<HTMLDivElement>(null)
  const edge = useRef<HTMLDivElement>(null)
  const paper = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (present) return
    const sheet = face.current
    const crease = edge.current
    const back = paper.current
    if (instant || from !== index || !sheet || !crease || !back || !sheet.animate) {
      remove?.()
      return
    }

    const frames = turnFrames(to > from, sheet.clientWidth / Math.max(1, sheet.clientHeight))
    const timing: KeyframeAnimationOptions = {
      duration: sheet.clientWidth < 760 ? 620 : 820,
      easing: 'cubic-bezier(.36,.06,.24,1)',
      fill: 'both',
    }
    const turn = crease.animate(frames.edge, timing)
    const counter = sheet.animate(frames.face, timing)
    const curl = back.animate(frames.paper, timing)
    turn.onfinish = () => remove?.()
    return () => {
      turn.onfinish = null
      turn.cancel()
      counter.cancel()
      curl.cancel()
    }
  }, [present, remove, from, to, instant, index])

  return (
    <section aria-label={label} inert={!present}
      style={!present && (instant || from !== index) ? { display: 'none' } : undefined}
      className={present ? 'book-page' : 'book-page turning'}>
      <div className="page-edge" ref={edge}>
        <div className="page-mask" style={!present && to > from ? { left: '-100%' } : undefined}>
          <div className="page-face" ref={face}>
            {children}
            <span className="page-folio" aria-hidden="true">
              <em>{index + 1}</em>
              <span>/</span>
              <span>{total}</span>
            </span>
          </div>
        </div>
        {!present && <div className="page-curl" ref={paper} aria-hidden="true">
          <div className="page-back" />
        </div>}
      </div>
    </section>
  )
}
