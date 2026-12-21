import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { usePresence, usePresenceData } from 'motion/react'

interface Walk {
  from: number
  to: number
  instant: boolean
}

interface RoomProps {
  index: number
  total: number
  label: string
  children: ReactNode
}

export function GalleryRoom({ index, total, label, children }: RoomProps) {
  const [present, remove] = usePresence()
  const { from, to, instant } = usePresenceData() as Walk
  const face = useRef<HTMLDivElement>(null)
  const skip = from < 0 || instant || (!present && from !== index)

  useLayoutEffect(() => {
    const room = face.current
    const work = room?.querySelector('.exhibit')
    if (!room || !work?.animate || skip) {
      if (!present) remove?.()
      return
    }

    const direction = to > from ? 1 : -1
    const duration = room.clientWidth < 760 ? 540 : 800
    const timing = { duration, easing: 'cubic-bezier(.42,0,.22,1)' }
    const travel = (distance: number) => {
      const x = direction * distance
      return [
        { transform: 'translateX(' + (present ? x : 0) + '%)' },
        { transform: 'translateX(' + (present ? 0 : -x) + '%)' },
      ]
    }
    const fade = present ? [0, 1] : [1, 0]
    const slide = work.animate(travel(100).map((frame, i) => ({
      ...frame,
      opacity: fade[i],
      filter: fade[i] ? 'blur(0)' : 'blur(3px)',
    })), { ...timing, fill: present ? 'none' : 'forwards' })
    const animations = [slide]
    // Keep the wall continuous while the lights and distant prints drift past.
    for (const layer of room.querySelectorAll('.light-track, .side-exhibits, .page-folio')) {
      const distance = layer.matches('.light-track') ? 32 : layer.matches('.side-exhibits') ? 12 : 0
      animations.push(layer.animate(travel(distance).map((frame, i) => ({
        ...frame, opacity: fade[i],
      })), { ...timing, fill: present ? 'none' : 'forwards' }))
    }
    const caption = room.querySelector(':is(.lost,.coding) .room-panel:nth-child(2), .music .room-panel:last-child')
    if (present && caption) {
      animations.push(caption.animate([{ opacity: 0 }, { opacity: 1 }], {
        delay: duration * .28, duration: duration * .62, fill: 'backwards', easing: 'ease-out',
      }))
    }
    if (!present) slide.onfinish = () => remove?.()
    return () => {
      slide.onfinish = null
      animations.forEach(animation => animation.cancel())
    }
  }, [present, remove, from, to, skip])

  return (
    <section aria-label={label} inert={!present} className={present ? 'gallery-room' : 'gallery-room departing'}>
      <div className="page-face" ref={face}>
        <div className="gallery-wall" aria-hidden="true">
          <div className="light-track"><i /><i /><i /></div>
          <div className="side-exhibits">
            <span className={index % 2 ? 'arc-print' : 'dusk-print'} />
            <span className={index % 2 ? 'dusk-print' : 'arc-print'} />
          </div>
          <div className="stone-floor" />
        </div>
        {children}
        <span className="page-folio" aria-hidden="true">
          <em>{index + 1}</em>
          <span>/</span>
          <span>{total}</span>
        </span>
      </div>
    </section>
  )
}
