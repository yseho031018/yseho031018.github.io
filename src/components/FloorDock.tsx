import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { EXHIBITION_ROOMS, type RoomId } from '../data/rooms'

interface FloorDockProps {
  currentIndex: number
  onPrev: () => void
  onNext: () => void
  onGoToRoom: (id: RoomId) => void
}

export function FloorDock({ currentIndex, onPrev, onNext, onGoToRoom }: FloorDockProps) {
  const previous = EXHIBITION_ROOMS[currentIndex - 1]
  const next = EXHIBITION_ROOMS[currentIndex + 1]
  return (
    <nav className="floor-guide" aria-label="전시관 이동 안내">
      <div className="gallery-bar">
        <button className="direction" disabled={!previous} onClick={onPrev}
          aria-label={previous ? '이전 전시실 ' + previous.shortTitle : '첫 번째 전시실'}>
          <ArrowLeft size={18} /><span>이전</span>
        </button>
        <div className="room-index">
          {EXHIBITION_ROOMS.map((room, i) => (
            <button key={room.id} onClick={() => onGoToRoom(room.id)}
              aria-label={room.hallLabel + ' ' + room.shortTitle} aria-current={i === currentIndex ? 'step' : undefined}>
              <span>{room.number}</span><span>{room.shortTitle}</span>
              {i === currentIndex && <motion.i layoutId="floor-marker" transition={{ duration: .3, ease: 'easeOut' }} />}
            </button>
          ))}
        </div>
        <button className="direction" onClick={next ? onNext : () => onGoToRoom('lobby')}
          aria-label={next ? '다음 전시실 ' + next.shortTitle : '입구로'}>
          <span>{next ? '다음' : '입구로'}</span><ArrowRight size={18} />
        </button>
      </div>
    </nav>
  )
}
