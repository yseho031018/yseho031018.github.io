import { ArrowUpRight, Download, Github, Moon, Sun } from 'lucide-react'
import { PROFILE } from '../data/profile'
import type { ExhibitionRoom, RoomId } from '../data/rooms'

interface GalleryHeaderProps {
  currentRoom: ExhibitionRoom
  isDark: boolean
  onGoToRoom: (id: RoomId) => void
  onToggleTheme: () => void
}

export function GalleryHeader({ currentRoom, isDark, onGoToRoom, onToggleTheme }: GalleryHeaderProps) {
  return (
    <header className="gallery-header">
      <div className="gallery-bar">
        <button className="wordmark" onClick={() => onGoToRoom('lobby')} aria-label="윤세호 포트폴리오 입구">
          <svg width="33" height="28" viewBox="0 0 33 28" fill="currentColor" aria-hidden="true">
            <path d="M0 6L9 1V22L0 27ZM12 6L21 1V22L12 27ZM24 6L33 1V22L24 27Z" />
          </svg>
          <span>Seho Yun</span>
        </button>
        <div className="location" aria-live="polite">
          <span>{currentRoom.number}</span>
          {currentRoom.id === 'lobby' ? '전시 입구' : currentRoom.shortTitle}
        </div>
        <div className="utilities">
          <a href={PROFILE.pdfUrl} download={PROFILE.pdfFileName} aria-label="포트폴리오 PDF 다운로드">
            <span>PDF</span><Download size={16} />
          </a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub 프로필">
            <Github size={17} className="sm:hidden" /><span>GitHub</span><ArrowUpRight size={16} className="hidden sm:block" />
          </a>
          <button onClick={onToggleTheme} aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  )
}
