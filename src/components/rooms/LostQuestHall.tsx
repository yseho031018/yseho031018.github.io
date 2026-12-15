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
    guard: 'findLocked() 행 잠금',
    detail: '한 물건에 대해 하나의 요청만 접수하고, 주인만 알 수 있는 특징을 질문합니다.',
  },
  {
    code: '02',
    state: 'OWNER_VERIFIED',
    label: '특징 검증',
    guard: '오답 5회 시 잠금',
    detail: '답이 틀릴 때마다 실패 횟수를 별도로 저장합니다. 다섯 번 틀리면 더 이상 답을 제출할 수 없습니다.',
  },
  {
    code: '03',
    state: 'APPROVED',
    label: 'HMAC QR 발급',
    guard: 'DB 원문 미저장 · 30분 만료',
    detail: 'DB에는 임의의 값만 저장하고, 위조 여부를 확인할 수 있도록 QR에 메시지 인증 코드(HMAC)를 넣습니다.',
  },
  {
    code: '04',
    state: 'QR_VERIFIED',
    label: '현장 1회 스캔',
    guard: '상수 시간 비교 · 동시 8건 중 1건 성공',
    detail: '현장에서 QR을 확인하는 즉시 사용 처리합니다. 같은 QR을 동시에 8번 스캔한 테스트에서도 한 번만 승인됐습니다.',
  },
  {
    code: '05',
    state: 'COMPLETED',
    label: '관리자 확정',
    guard: 'DB 역할 재조회 · 50 XP 멱등성',
    detail: '관리자 권한을 DB에서 다시 확인하고 반환을 확정합니다. 같은 요청을 반복해도 보상은 한 번만 지급합니다.',
  },
] as const

const SCENE_SHORT_LABELS = ['메인 홈', '통합 검색', 'AI 매칭', '사진 비교']
const STEP_DURATION_MS = 4500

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

            <p
              className="mt-3 border-l-[3px] pl-3 text-[15px] font-semibold leading-snug text-[var(--ink-primary)]"
              style={{ borderColor: accentText }}
            >
              {project.engineeringQuestion}
            </p>

            <p className="mt-3 text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
              {project.systemSolution}
            </p>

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


      {/* Bottom Compact Interactive Exhibit: 5-Stage Return Workflow */}
      <div
        className="mt-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]/90 px-4 py-3"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocused(false)
          }
        }}
      >
        <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-md px-2 py-0.5 font-mono-tech text-[14px] font-bold"
              style={{
                backgroundColor: isDark ? 'rgba(45,212,191,0.14)' : 'rgba(13,148,136,0.11)',
                color: accentText,
              }}
            >
              01 — 05
            </span>
            <span className="text-[14px] font-bold text-[var(--ink-primary)]">
              반환 과정
            </span>
          </div>
          <div className="flex items-center gap-2.5 overflow-hidden">
            <AnimatePresence mode="wait" custom={slideDir} initial={false}>
              <motion.span
                key={activeStep.state}
                custom={slideDir}
                variants={STEP_SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono-tech text-[14px] font-semibold"
                style={{ color: accentText }}
              >
                {activeStep.guard}
              </motion.span>
            </AnimatePresence>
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
        </div>

        <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-5">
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

        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={slideDir} initial={false}>
            <motion.p
              key={activeStep.state}
              custom={slideDir}
              variants={STEP_SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]"
            >
              <strong className="font-mono-tech mr-1.5 text-[var(--ink-primary)]">
                [{activeStep.state}]
              </strong>
              {activeStep.detail}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      </RoomPanels>
    </div>
  )
}
