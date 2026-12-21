import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { GalleryRoom } from './components/GalleryRoom'
import { FloorDock } from './components/FloorDock'
import { GalleryHeader } from './components/GalleryHeader'
import { ProjectModal, type ModalTab } from './components/ProjectModal'
import { EpilogueRoom } from './components/rooms/EpilogueRoom'
import { CodingEduHall } from './components/rooms/CodingEduHall'
import { LobbyRoom } from './components/rooms/LobbyRoom'
import { LostQuestHall } from './components/rooms/LostQuestHall'
import { MyMusicHall } from './components/rooms/MyMusicHall'
import { StudyRoom } from './components/rooms/StudyRoom'
import { getProjectBySlug, type ProjectSlug } from './data/projects'
import { EXHIBITION_ROOMS, getRoomIndex, type RoomId } from './data/rooms'

interface ModalState {
  slug: ProjectSlug | null
  tab: ModalTab
  deepDiveId?: string
  shotIndex?: number
}

export function App() {
  const reduceMotion = useReducedMotion()
  const [roomIndex, setRoomIndex] = useState(() => {
    const id = window.location.hash.match(/^#(?:room|project)\/([a-z0-9-]+)$/)?.[1]
    return Math.max(0, EXHIBITION_ROOMS.findIndex(room => room.id === id))
  })
  const [fromIndex, setFromIndex] = useState(-1)
  const [modal, setModal] = useState<ModalState>({ slug: null, tab: 'architecture' })
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))

  const stageRef = useRef<HTMLElement | null>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)

  const currentRoom = EXHIBITION_ROOMS[roomIndex] ?? EXHIBITION_ROOMS[0]

  const navigateToIndex = useCallback((nextIndex: number) => {
    const clamped = Math.max(0, Math.min(EXHIBITION_ROOMS.length - 1, nextIndex))
    if (clamped === roomIndex) return
    setFromIndex(roomIndex)
    setRoomIndex(clamped)
    const targetId = EXHIBITION_ROOMS[clamped].id
    window.history.replaceState(null, '', targetId === 'lobby' ? '#lobby' : '#room/' + targetId)
  }, [roomIndex])

  const goToRoom = useCallback(
    (id: RoomId) => {
      navigateToIndex(getRoomIndex(id))
    },
    [navigateToIndex],
  )

  const goPrev = useCallback(() => {
    navigateToIndex(roomIndex - 1)
  }, [navigateToIndex, roomIndex])

  const goNext = useCallback(() => {
    navigateToIndex(roomIndex + 1)
  }, [navigateToIndex, roomIndex])

  // Reset stage internal scroll to top whenever entering a new exhibition room
  useEffect(() => {
    if (stageRef.current) {
      stageRef.current.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [roomIndex])

  // Apply per-room gallery pigment theme & light/dark mode smoothly
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', isDark)
    const t = currentRoom.theme
    const bg = isDark ? t.darkBg : t.lightBg
    root.style.setProperty('--canvas', bg)
    root.style.setProperty('--surface-soft', isDark ? t.darkSurfaceSoft : t.lightSurfaceSoft)
    root.style.setProperty('--border-subtle', isDark ? t.darkBorder : t.lightBorder)
    root.style.setProperty('--room-accent', isDark ? t.accentTextDark : t.accentTextLight)

    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', bg)
    }
    try {
      window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light')
    } catch {
      // Ignore storage errors
    }
  }, [currentRoom, isDark])

  // URL hash sync (#room/<id> or #project/<slug>)
  useEffect(() => {
    const syncFromHash = () => {
      setFromIndex(-1)
      const hash = window.location.hash
      const projectMatch = hash.match(/^#project\/([a-z0-9-]+)$/)
      if (projectMatch) {
        const found = getProjectBySlug(projectMatch[1])
        if (found) {
          setRoomIndex(getRoomIndex(found.slug))
          setModal({ slug: found.slug, tab: 'architecture' })
        }
        return
      }
      const roomMatch = hash.match(/^#room\/([a-z0-9-]+)$/)
      if (roomMatch) {
        const idx = EXHIBITION_ROOMS.findIndex((r) => r.id === roomMatch[1])
        if (idx !== -1) setRoomIndex(idx)
      }
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  // Keyboard ArrowLeft / ArrowRight exhibition navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modal.slug) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [modal.slug, goNext, goPrev])

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (modal.slug || e.touches.length !== 1) return
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (modal.slug || !touchStartRef.current || e.changedTouches.length !== 1) return
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y
    touchStartRef.current = null

    if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  const openProjectModal = useCallback(
    (slug: ProjectSlug, tab: ModalTab = 'architecture', deepDiveId?: string, shotIndex?: number) => {
      setModal({ slug, tab, deepDiveId, shotIndex })
      window.history.replaceState(null, '', `#project/${slug}`)
    },
    [],
  )

  const closeProjectModal = useCallback(() => {
    setModal((prev) => ({ ...prev, slug: null }))
    const currentId = EXHIBITION_ROOMS[roomIndex]?.id ?? 'lobby'
    window.history.replaceState(null, '', currentId === 'lobby' ? '#lobby' : `#room/${currentId}`)
  }, [roomIndex])

  const openProjectObj = modal.slug ? (getProjectBySlug(modal.slug) ?? null) : null
  const activeExhibitProject = currentRoom.projectSlug
    ? getProjectBySlug(currentRoom.projectSlug)
    : undefined

  return (
    <MotionConfig reducedMotion="user">
      <div className="gallery-wall-transition relative flex h-[100dvh] flex-col overflow-hidden text-[var(--ink-primary)]">
        {/* Underlying Exhibition Shell gently steps back in depth when Detail Alcove opens */}
        <motion.div
          animate={{
            scale: openProjectObj ? 0.993 : 1,
            opacity: openProjectObj ? 0.45 : 1,
          }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-full flex-col overflow-hidden will-change-transform"
          aria-hidden={Boolean(openProjectObj)}
        >
          <GalleryHeader
            currentRoom={currentRoom}
            isDark={isDark}
            onGoToRoom={goToRoom}
            onToggleTheme={() => setIsDark((prev) => !prev)}
          />

          {/* Exhibition Gallery Stage (One Focused Room at a Time) */}
          <main
            ref={stageRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="gallery-stage relative flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain"
          >
            <AnimatePresence
              initial={false}
              custom={{ from: fromIndex, to: roomIndex, instant: Boolean(reduceMotion) }}
            >
              <GalleryRoom
                key={currentRoom.id}
                index={roomIndex}
                total={EXHIBITION_ROOMS.length}
                label={currentRoom.hallLabel + ' — ' + currentRoom.title}
              >
                {currentRoom.id === 'lobby' && (
                  <LobbyRoom
                    onEnterExhibition={() => goToRoom('lost-quest')}
                    onGoToRoom={goToRoom}
                  />
                )}

                {activeExhibitProject?.slug === 'lost-quest' && (
                  <LostQuestHall
                    room={currentRoom}
                    project={activeExhibitProject}
                    isDark={isDark}
                    onOpenModal={(tab, index) => openProjectModal(activeExhibitProject.slug, tab, undefined, index)}
                  />
                )}

                {activeExhibitProject?.slug === 'codingedu' && (
                  <CodingEduHall
                    room={currentRoom}
                    project={activeExhibitProject}
                    isDark={isDark}
                    onOpenModal={(tab, index) => openProjectModal(activeExhibitProject.slug, tab, undefined, index)}
                  />
                )}

                {activeExhibitProject?.slug === 'my-music' && (
                  <MyMusicHall
                    room={currentRoom}
                    project={activeExhibitProject}
                    isDark={isDark}
                    onOpenModal={(tab) => openProjectModal(activeExhibitProject.slug, tab)}
                  />
                )}

                {currentRoom.id === 'study' && (
                  <StudyRoom
                    onOpenProject={(slug, tab, deepDiveId) =>
                      openProjectModal(slug, tab ?? 'architecture', deepDiveId)
                    }
                  />
                )}

                {currentRoom.id === 'epilogue' && <EpilogueRoom onGoToRoom={goToRoom} />}
              </GalleryRoom>
            </AnimatePresence>
          </main>

          <FloorDock
            currentIndex={roomIndex}
            onPrev={goPrev}
            onNext={goNext}
            onGoToRoom={goToRoom}
          />
        </motion.div>

        <ProjectModal
          project={openProjectObj}
          initialTab={modal.tab}
          initialDeepDiveId={modal.deepDiveId}
          initialShotIndex={modal.shotIndex}
          isDark={isDark}
          onClose={closeProjectModal}
          onSelectProject={(slug, tab) => {
            goToRoom(slug)
            openProjectModal(slug, tab ?? 'architecture')
          }}
        />
      </div>
    </MotionConfig>
  )
}
