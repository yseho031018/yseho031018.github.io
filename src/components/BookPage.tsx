import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { usePresence, usePresenceData } from 'motion/react'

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

export function BookPage({ children }: { children: ReactNode }) {
  const [present, remove] = usePresence()
  const direction = usePresenceData() as number
  const face = useRef<HTMLDivElement>(null)
  const edge = useRef<HTMLDivElement>(null)
  const paper = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (present) return
    const sheet = face.current
    const crease = edge.current
    const back = paper.current
    if (!direction || !sheet || !crease || !back || !sheet.animate) {
      remove?.()
      return
    }

    const frames = turnFrames(direction > 0, sheet.clientWidth / Math.max(1, sheet.clientHeight))
    const timing: KeyframeAnimationOptions = {
      duration: sheet.clientWidth < 760 ? 420 : 560,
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
  }, [present, remove, direction])

  return (
    <div inert={!present} className={present ? 'book-page' : 'book-page turning'}>
      <div className="page-edge" ref={edge}>
        <div className="page-mask" style={!present && direction > 0 ? { left: '-100%' } : undefined}>
          <div className="reading-sheet" ref={face}>
            <div className="mx-auto w-full max-w-[1400px] px-5 py-4 sm:px-8 sm:py-5">
              {children}
            </div>
          </div>
        </div>
        {!present && <div className="page-curl" ref={paper} aria-hidden="true">
          <div className="page-back" />
        </div>}
      </div>
    </div>
  )
}
