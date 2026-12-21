import { RoomPanels } from '../RoomPanels'
import { useEffect, useState } from 'react'
import { Code2, Github, Layers, Pause, Play, ShieldAlert } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { ProjectCaseStudy } from '../../data/projects'
import type { ExhibitionRoom } from '../../data/rooms'
import type { ModalTab } from '../ProjectModal'

interface LostQuestHallProps {
  room: ExhibitionRoom
  project: ProjectCaseStudy
  isDark: boolean
  onOpenModal: (tab: ModalTab, shotIndex?: number) => void
}

const WORKFLOW_STEPS = [
  {
    code: '01',
    state: 'PENDING',
    label: '반환 요청',
    headline: '한 물건에 두 사람이 요청하면?',
    detail: '먼저 들어온 요청이 처리될 때까지 해당 물건의 DB 행을 잠급니다. 다음 요청은 접수 여부를 다시 확인합니다.',
  },
  {
    code: '02',
    state: 'OWNER_VERIFIED',
    label: '특징 검증',
    headline: '다섯 번 틀리면 추가 시도를 막습니다',
    detail: '주인만 아는 특징을 묻고, 답이 틀려도 오답 횟수는 따로 저장합니다. 다섯 번째 오답부터는 정답을 입력해도 차단합니다.',
  },
  {
    code: '03',
    state: 'APPROVED',
    label: 'HMAC QR 발급',
    headline: '30분 동안 한 번만 쓰는 QR',
    detail: '서버에서 HMAC으로 위조 여부를 확인합니다. DB에는 QR 원문 대신 발급할 때 만든 임의의 값만 저장합니다.',
  },
  {
    code: '04',
    state: 'QR_VERIFIED',
    label: '현장 1회 스캔',
    headline: '동시에 8번 스캔해도 승인은 1번',
    detail: '먼저 승인된 요청이 QR을 사용 처리한 뒤 다음 요청을 확인합니다. 테스트에서 나머지 7건은 모두 거절됐습니다.',
  },
  {
    code: '05',
    state: 'COMPLETED',
    label: '관리자 확정',
    headline: '완료 요청 6건에도 보상은 한 번',
    detail: '관리자 권한을 다시 확인하고 반환을 확정합니다. 동시 요청 6건에 모두 성공으로 응답했지만 50 XP 지급 기록은 한 건만 남았습니다.',
  },
] as const

const SCENE_SHORT_LABELS = ['메인 홈', '통합 검색', 'AI 매칭', '사진 비교']
const STEP_DURATION_MS = 8000

const STEP_SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 18 : -18,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -14 : 14,
  }),
}

export function LostQuestHall({ room, project, isDark, onOpenModal }: LostQuestHallProps) {
  const reduceMotion = useReducedMotion()
  const [shotIndex, setShotIndex] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [slideDir, setSlideDir] = useState(1)
  const [autoPlay, setAutoPlay] = useState(() => !reduceMotion)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const isRunning = autoPlay && !isHovered && !isFocused && !reduceMotion

  useEffect(() => {
    if (!isRunning) return
    const timer = window.setTimeout(() => {
      setSlideDir(1)
      setStepIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length)
    }, STEP_DURATION_MS)
    return () => window.clearTimeout(timer)
  }, [isRunning, stepIndex])

  const handleSelectStep = (idx: number) => {
    setSlideDir(idx >= stepIndex ? 1 : -1)
    setStepIndex(idx)
    setAutoPlay(false)
  }

  const handleToggleAutoPlay = () => {
    setAutoPlay((prev) => {
      const next = !prev
      if (next) {
        setSlideDir(1)
        setIsHovered(false)
        setIsFocused(false)
      }
      return next
    })
  }

  const shots = project.screenshots
  const activeShot = shots[shotIndex] ?? shots[0]
  const activeStep = WORKFLOW_STEPS[stepIndex]
  const accentText = isDark ? room.theme.accentTextDark : room.theme.accentTextLight

  const stepNote = (
    <section className="return-note" aria-label="반환 단계 설명" aria-live={isRunning ? 'off' : 'polite'} aria-atomic="true">
      <div className="return-caption">반환 과정　{activeStep.code} / 05　·　{activeStep.label}</div>
      <AnimatePresence initial={false} custom={slideDir} mode="popLayout">
        <motion.div key={activeStep.state} custom={slideDir} variants={STEP_SLIDE_VARIANTS}
          initial="enter" animate="center" exit="exit" transition={{ duration: reduceMotion ? 0 : 0.2 }}>
          <h2>{activeStep.headline}</h2>
          <p>{activeStep.detail}</p>
        </motion.div>
      </AnimatePresence>
    </section>
  )

  return (
    <div className="exhibit lost">
      {/* Main Split: Compact 16:9 Daylight Frame + Open Wall Placard */}
      <RoomPanels labels={["개요","서비스 화면","반환 과정"]}>
        {/* Right 5 cols: Concise Open Wall Typography */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
              <div className="flex items-baseline gap-2.5">
                <span
                  className="font-editorial text-4xl leading-none italic"
                  style={{ color: accentText }}
                >
                  {room.number}
                </span>
                <span className="text-[14px] font-bold" style={{ color: accentText }}>
                  팀 프로젝트 · 백엔드 리드
                </span>
              </div>
              <span className="font-mono-tech text-[14px] text-[var(--ink-muted)]">
                {project.period}
              </span>
            </div>

            <h1 className="mt-2.5 text-[30px] font-bold leading-tight tracking-tight text-[var(--ink-primary)] sm:text-[34px]">
              {project.title}
            </h1>
            <p className="mt-0.5 text-[15.5px] font-medium text-[var(--ink-secondary)]">
              {project.tagline}
            </p>

            {stepNote}
            <div className="return-overview">
              <p className="mt-3 border-l-[3px] pl-3 font-semibold" style={{ borderColor: accentText }}>
                {project.engineeringQuestion}
              </p>
              <p className="mt-3 text-[15px] text-[var(--ink-secondary)]">{project.systemSolution}</p>
            </div>

            {/* Hairline Proof Numbers */}
            <div className="mt-3.5 grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)] py-2.5">
              {project.metrics.slice(0, 3).map((metric, idx) => (
                <div key={metric.label} className={idx === 0 ? 'pr-3' : 'px-3'}>
                  <div className="font-mono-tech text-[19px] font-bold text-[var(--ink-primary)]">
                    {metric.value}
                  </div>
                  <div className="text-[14px] font-medium text-[var(--ink-muted)]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hall-actions mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenModal('architecture')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--ink-primary)] px-3.5 py-2.5 text-[15px] font-semibold text-[var(--canvas)] transition hover:opacity-90"
            >
              <Layers className="h-4 w-4" />
              <span>구조 해설</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('deep-dive')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2.5 text-[14px] font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--surface-soft)]"
            >
              <Code2 className="h-4 w-4" style={{ color: accentText }} />
              <span>코드</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('api-schema')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2.5 text-[14px] font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--surface-soft)]"
            >
              <ShieldAlert className="h-4 w-4" style={{ color: accentText }} />
              <span>오류 계약</span>
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
              aria-label="LOST QUEST GitHub 저장소"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>
        {/* Left 7 cols */}
        <div className="screen-column">
          <div className="museum-frame overflow-hidden rounded-2xl p-2.5 sm:p-3">
            <button
              type="button"
              onClick={() => onOpenModal('preview', shotIndex)}
              className="screen-window relative block cursor-zoom-in w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white text-left"
              aria-label={`${project.title} ${activeShot.title} 크게 보기`}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeShot.src}
                  src={activeShot.src}
                  alt={activeShot.title}
                  initial={{ opacity: 0, scale: 1.012 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  style={{ objectPosition: `center ${activeShot.previewY ?? 0}%` }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </button>

            <div className="mt-2.5 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-center">
              <p className="text-[15px] font-bold text-[var(--ink-primary)]">
                {activeShot.title}
              </p>

              <div className="flex shrink-0 flex-wrap items-center gap-1">
                {shots.map((shot, idx) => {
                  const selected = idx === shotIndex
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setShotIndex(idx)}
                      className={`rounded-lg px-2.5 py-1 text-[14px] font-semibold transition ${
                        selected
                          ? 'bg-[var(--ink-primary)] text-[var(--canvas)]'
                          : 'bg-[var(--surface-soft)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {SCENE_SHORT_LABELS[idx] ?? `0${idx + 1}`}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>


      <div className="return-controls" role="group" aria-label="반환 과정"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsFocused(false)
        }}
      >
        {stepNote}
        <div className="return-heading">
          <span>반환 과정</span>
            <button
              type="button"
              onClick={handleToggleAutoPlay}
              aria-label={autoPlay ? '반환 과정 자동 순환 일시정지' : '반환 과정 자동 순환 재생'}
              title={autoPlay ? '일시정지' : '자동 재생'}
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[var(--border-strong)] bg-transparent !p-0 text-[var(--ink-secondary)] transition hover:bg-[var(--surface-soft)] hover:text-[var(--ink-primary)]"
            >
              {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
        </div>
        <div className="return-steps">
          {WORKFLOW_STEPS.map((step, idx) => {
            const active = idx === stepIndex
            return (
              <button
                key={step.state}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectStep(idx)}
                className={`relative flex items-center justify-between gap-1.5 overflow-hidden rounded-lg border px-2.5 py-1.5 text-left transition ${
                  active
                    ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--canvas)]'
                    : 'border-[var(--border-subtle)] bg-[var(--canvas)]/60 text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span className="text-[14px] font-bold">
                  <span className="font-mono-tech mr-1.5 text-[14px] opacity-75">{step.code}</span>
                  {step.label}
                </span>
                {active && isRunning && (
                  <motion.span
                    key={`progress-${step.state}`}
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: STEP_DURATION_MS / 1000, ease: 'linear' }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] origin-left"
                    style={{
                      backgroundColor: isDark ? 'rgba(27,27,25,0.38)' : 'rgba(255,252,245,0.58)',
                    }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
      </RoomPanels>
    </div>
  )
}
