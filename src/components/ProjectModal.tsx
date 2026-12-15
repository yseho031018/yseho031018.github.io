import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  ExternalLink,
  FileCode2,
  Github,
  Image as ImageIcon,
  Layers,
  X,
  ZoomIn,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { PROJECTS, type ProjectCaseStudy, type ProjectSlug } from '../data/projects'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { CodeBlock } from './CodeBlock'
import { MyMusicVisualPreview } from './MyMusicVisualPreview'

export type ModalTab = 'architecture' | 'deep-dive' | 'api-schema' | 'preview'

interface ProjectModalProps {
  project: ProjectCaseStudy | null
  initialTab: ModalTab
  initialDeepDiveId?: string
  initialShotIndex?: number
  isDark: boolean
  onClose: () => void
  onSelectProject: (slug: ProjectSlug, tab?: ModalTab) => void
}

const TAB_ORDER: ModalTab[] = ['architecture', 'deep-dive', 'api-schema', 'preview']

const METHOD_STYLES = {
  GET: 'bg-teal-600/12 text-teal-800 border-teal-600/25 dark:bg-teal-400/15 dark:text-teal-300 dark:border-teal-400/30',
  POST: 'bg-sky-600/12 text-sky-800 border-sky-600/25 dark:bg-sky-400/15 dark:text-sky-300 dark:border-sky-400/30',
  PUT: 'bg-amber-600/12 text-amber-800 border-amber-600/25 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30',
  DELETE: 'bg-rose-600/12 text-rose-800 border-rose-600/25 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30',
} as const

const CONTENT_SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir === 0 ? 0 : dir > 0 ? 34 : -34,
    y: dir === 0 ? 12 : 0,
  }),
  center: {
    opacity: 1,
    x: 0,
    y: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir === 0 ? 0 : dir > 0 ? -24 : 24,
    y: dir === 0 ? -8 : 0,
  }),
}

export function ProjectModal({
  project,
  initialTab,
  initialDeepDiveId,
  initialShotIndex = 0,
  isDark,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>(initialTab)
  const [slideDir, setSlideDir] = useState<number>(0)
  const [activeDeepDiveId, setActiveDeepDiveId] = useState<string>('')
  const [shotIndex, setShotIndex] = useState<number>(0)
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string; caption: string } | null>(
    null,
  )
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!project) return
    setActiveTab(initialTab)
    const targetDeepDive =
      initialDeepDiveId && project.deepDives.some((d) => d.id === initialDeepDiveId)
        ? initialDeepDiveId
        : project.deepDives[0]?.id ?? ''
    setActiveDeepDiveId(targetDeepDive)
    setShotIndex(initialShotIndex)
    setZoomImage(null)
  }, [project, initialTab, initialDeepDiveId, initialShotIndex])

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' })
  }, [activeTab, project?.slug])

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomImage) {
          setZoomImage(null)
        } else {
          onClose()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, zoomImage, onClose])

  const handleTabChange = (nextTab: ModalTab) => {
    if (nextTab === activeTab) return
    const curIdx = TAB_ORDER.indexOf(activeTab)
    const nxtIdx = TAB_ORDER.indexOf(nextTab)
    setSlideDir(nxtIdx > curIdx ? 1 : -1)
    setActiveTab(nextTab)
  }

  const handleProjectSwitch = (targetSlug: ProjectSlug, dir: number) => {
    setSlideDir(dir)
    onSelectProject(targetSlug, activeTab)
  }

  const currentIdx = project ? PROJECTS.findIndex((p) => p.slug === project.slug) : 0
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length]
  const activeDeepDive = project
    ? (project.deepDives.find((d) => d.id === activeDeepDiveId) ?? project.deepDives[0])
    : null
  const activeShot = project
    ? (project.screenshots[shotIndex] ?? project.screenshots[0] ?? null)
    : null

  const TABS: { id: ModalTab; label: string; icon: typeof Layers }[] = project
    ? [
        { id: 'architecture', label: '시스템 구조', icon: Layers },
        { id: 'deep-dive', label: `핵심 코드 (${project.deepDives.length})`, icon: Code2 },
        { id: 'api-schema', label: '오류 계약 · DB', icon: Database },
        {
          id: 'preview',
          label:
            project.screenshots.length > 0
              ? `서비스 화면 (${project.screenshots.length})`
              : '기기 · 증거',
          icon: ImageIcon,
        },
      ]
    : []

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-detail-alcove"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} 상세 열람실`}
          initial={{ opacity: 0, y: 14, scale: 0.995 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.995 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="reading-room gallery-wall-transition fixed inset-0 z-50 flex flex-col bg-[var(--canvas)] text-[var(--ink-primary)] shadow-[0_-18px_60px_rgba(15,23,42,0.16)] will-change-transform"
        >
          {/* Single-Row Slim Top Header Bar (Never wraps on desktop) */}
          <header className="shrink-0 border-b border-[var(--border-subtle)] bg-[var(--surface)]/95 backdrop-blur-md">
            <div className="mx-auto flex min-h-[56px] max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:flex-nowrap">
              {/* Left: Back to Room + Animated Project Identity */}
              <div className="flex min-w-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--canvas)] px-3 py-1.5 text-[13.5px] font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--surface-soft)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>전시실로</span>
                </button>

                <span className="hidden h-4 w-px shrink-0 bg-[var(--border-strong)] sm:inline-block" />

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={project.slug}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="flex min-w-0 items-baseline gap-2"
                  >
                    <span
                      className="font-editorial text-[26px] leading-none italic"
                      style={{ color: project.accent.hex }}
                    >
                      {project.index}
                    </span>
                    <h2 className="truncate text-[17.5px] font-bold tracking-tight text-[var(--ink-primary)] sm:text-[19px]">
                      {project.title}
                    </h2>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Center: Single-Row Inline Tabs with Smooth Gliding Pill */}
              <nav
                aria-label="상세 열람 탭"
                className="order-3 flex w-full items-center gap-1 overflow-x-auto pb-0.5 lg:order-2 lg:w-auto lg:shrink-0 lg:pb-0"
              >
                {TABS.map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleTabChange(tab.id)}
                      className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13.5px] font-semibold transition-colors ${
                        isActive
                          ? 'text-[var(--canvas)]'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="detail-active-tab"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-[var(--ink-primary)]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </span>
                    </button>
                  )
                })}
              </nav>

              {/* Right: Compact Project Switcher + External Links */}
              <div className="order-2 flex shrink-0 items-center gap-1.5 lg:order-3">
                <div className="hidden items-center gap-1 xl:flex">
                  <button
                    type="button"
                    onClick={() => handleProjectSwitch(prevProject.slug, -1)}
                    className="inline-flex h-8.5 items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2 text-[12.5px] font-medium text-[var(--ink-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] 2xl:px-2.5"
                    title={`이전 작품: ${prevProject.title}`}
                    aria-label={`이전 작품: ${prevProject.title}`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden 2xl:inline">{prevProject.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleProjectSwitch(nextProject.slug, 1)}
                    className="inline-flex h-8.5 items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2 text-[12.5px] font-medium text-[var(--ink-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] 2xl:px-2.5"
                    title={`다음 작품: ${nextProject.title}`}
                    aria-label={`다음 작품: ${nextProject.title}`}
                  >
                    <span className="hidden 2xl:inline">{nextProject.title}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8.5 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-[13px] font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">데모</span>
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-8.5 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-[13px] font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  aria-label="상세 열람실 닫기"
                  title="닫기 (ESC)"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </header>

          {/* Full-Width Reading Body with Directional Tab/Project Transitions */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain"
          >
            <div className="mx-auto w-full max-w-[1400px] px-5 py-4 sm:px-8 sm:py-5">
              <AnimatePresence mode="wait" custom={slideDir} initial={false}>
                <motion.div
                  key={`${project.slug}-${activeTab}`}
                  custom={slideDir}
                  variants={CONTENT_SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.19, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* TAB 1: ARCHITECTURE & OWNERSHIP */}
                  {activeTab === 'architecture' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span
                            className="text-[13.5px] font-bold"
                            style={{ color: project.accent.hex }}
                          >
                            시스템 아키텍처 &amp; 책임 경계
                          </span>
                          <span className="text-[var(--ink-muted)]">·</span>
                          <h3 className="text-[18px] font-bold text-[var(--ink-primary)] sm:text-[20px]">
                            {project.subtitle}
                          </h3>
                        </div>
                        <span
                          className={`w-fit rounded-full border px-3 py-0.5 text-[13px] font-semibold ${project.accent.badge}`}
                        >
                          {project.role}
                        </span>
                      </div>

                      <ArchitectureDiagram project={project} isDark={isDark} />

                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6">
                          <p
                            className="text-[13.5px] font-bold"
                            style={{ color: project.accent.hex }}
                          >
                            직접 설계·구현한 담당 범위
                          </p>
                          <p className="mt-2 text-[16px] leading-[1.75] text-[var(--ink-primary)]">
                            {project.ownershipSummary}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-soft)]/55 p-5 sm:p-6">
                          <p className="text-[13.5px] font-bold text-[var(--ink-muted)]">
                            구현 경계 및 범위 참고
                          </p>
                          <p className="mt-2 text-[16px] leading-[1.75] text-[var(--ink-secondary)]">
                            {project.scopeNote}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: DEEP-DIVE CODE & INVARIANTS (Left Rail 100% Visible Without Scrolling) */}
                  {activeTab === 'deep-dive' && activeDeepDive && (
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
                      <aside className="space-y-3 lg:sticky lg:top-4 lg:col-span-4">
                        <div>
                          <p className="mb-1.5 text-[14px] font-bold text-[var(--ink-muted)]">
                            문제 해결 사례 ({project.deepDives.length})
                          </p>
                          <div className="space-y-1.5">
                            {project.deepDives.map((item, idx) => {
                              const selected = item.id === activeDeepDive.id
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => setActiveDeepDiveId(item.id)}
                                  className={`w-full rounded-xl border px-3 py-2 text-left transition ${
                                    selected
                                      ? 'border-[var(--ink-primary)] bg-[var(--surface)] shadow-sm'
                                      : 'border-[var(--border-subtle)] bg-[var(--surface)]/55 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]'
                                  }`}
                                >
                                  <div
                                    className="text-[14px] font-semibold leading-snug"
                                    style={{
                                      color: selected ? 'var(--room-accent)' : 'var(--ink-muted)',
                                    }}
                                  >
                                    사례 0{idx + 1} · {item.tag}
                                  </div>
                                  <p className="mt-1 text-[16px] font-bold leading-snug text-[var(--ink-primary)]">
                                    {item.title}
                                  </p>
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-3">
                          <p className="text-[14px] font-bold text-[var(--ink-muted)]">
                            설계 원칙
                          </p>
                          <div className="mt-2 divide-y divide-[var(--border-subtle)]">
                            {project.invariants.map((inv) => (
                              <div key={inv.label} className="py-1.5 first:pt-0 last:pb-0">
                                <div className="flex items-baseline justify-between gap-2">
                                  <p className="text-[15px] leading-snug font-bold text-[var(--ink-primary)]">
                                    {inv.rule}
                                  </p>
                                  <span
                                    className="shrink-0 text-[13px] font-bold"
                                    style={{ color: 'var(--room-accent)' }}
                                  >
                                    {inv.label}
                                  </span>
                                </div>
                                <p className="mt-1 text-[14px] leading-snug [overflow-wrap:anywhere] text-[var(--ink-secondary)]">
                                  {inv.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </aside>

                      <div className="lg:col-span-8">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={activeDeepDive.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-7"
                          >
                            <div>
                              <span
                                className={`inline-flex items-center rounded-full border px-3 py-1 text-[13px] font-semibold ${project.accent.badge}`}
                              >
                                {activeDeepDive.tag}
                              </span>
                              <h3 className="mt-3 text-[22px] font-bold leading-snug text-[var(--ink-primary)] sm:text-[26px]">
                                {activeDeepDive.title}
                              </h3>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-soft)]/55 p-4 sm:p-5">
                                <p className="text-[14px] font-bold text-rose-700 dark:text-rose-300">
                                  01　문제
                                </p>
                                <p className="mt-2 text-[15px] leading-[1.72] text-[var(--ink-primary)]">
                                  {activeDeepDive.problem}
                                </p>
                              </div>
                              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-soft)]/55 p-4 sm:p-5">
                                <p
                                  className="text-[14px] font-bold"
                                  style={{ color: project.accent.hex }}
                                >
                                  02　해결
                                </p>
                                <p className="mt-2 text-[15px] leading-[1.72] text-[var(--ink-primary)]">
                                  {activeDeepDive.decision}
                                </p>
                              </div>
                              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-soft)]/55 p-4 sm:p-5">
                                <p className="text-[14px] font-bold text-sky-700 dark:text-sky-300">
                                  03　검증
                                </p>
                                <p className="mt-2 text-[15px] leading-[1.72] text-[var(--ink-primary)]">
                                  {activeDeepDive.verification}
                                </p>
                              </div>
                            </div>

                            <CodeBlock
                              filePath={activeDeepDive.codeFile}
                              code={activeDeepDive.codeSnippet}
                              accentHex={project.accent.hex}
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: API FAILURE CONTRACT & DB SCHEMA */}
                  {activeTab === 'api-schema' && (
                    <div className="space-y-6">
                      <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]">
                        <div className="border-b border-[var(--border-subtle)] bg-[var(--surface-soft)]/55 px-6 py-4">
                          <h3 className="text-[17px] font-bold text-[var(--ink-primary)]">
                            API 실패 계약 &amp; 클라이언트 복구 동작 (Error Contract)
                          </h3>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[680px] border-collapse text-left text-[15px]">
                            <thead>
                              <tr className="border-b border-[var(--border-subtle)] text-[13.5px] font-bold text-[var(--ink-muted)]">
                                <th className="px-6 py-3.5">상태 코드</th>
                                <th className="px-6 py-3.5">발생 상황</th>
                                <th className="px-6 py-3.5">클라이언트 복구 행동</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border-subtle)]">
                              {project.errorContracts.map((err) => (
                                <tr key={err.code}>
                                  <td className="whitespace-nowrap px-6 py-4 font-mono-tech text-[14px] font-bold text-rose-700 dark:text-rose-300">
                                    {err.code}
                                  </td>
                                  <td className="px-6 py-4 text-[var(--ink-primary)]">
                                    {err.situation}
                                  </td>
                                  <td className="px-6 py-4 text-[var(--ink-secondary)]">
                                    {err.clientAction}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                          <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-[18px] font-bold text-[var(--ink-primary)]">
                              주요 REST API 명세
                            </h3>
                            <span className="text-[14px] font-medium text-[var(--ink-muted)]">
                              핵심 {project.endpoints.length}개 경로
                            </span>
                          </div>

                          <div className="divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]">
                            {project.endpoints.map((ep, idx) => (
                              <div key={idx} className="p-5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      className={`rounded-md border px-2.5 py-0.5 font-mono-tech text-[12.5px] font-bold ${
                                        METHOD_STYLES[ep.method]
                                      }`}
                                    >
                                      {ep.method}
                                    </span>
                                    <code className="font-mono-tech text-[15px] font-bold text-[var(--ink-primary)]">
                                      {ep.path}
                                    </code>
                                  </div>
                                  <span className="rounded-full bg-[var(--surface-soft)] px-3 py-0.5 font-mono-tech text-[12.5px] font-medium text-[var(--ink-secondary)]">
                                    {ep.auth}
                                  </span>
                                </div>
                                <p className="mt-2.5 text-[15.5px] leading-relaxed text-[var(--ink-secondary)]">
                                  {ep.summary}
                                </p>
                                <p className="font-mono-tech mt-2 text-[13.5px] text-[var(--ink-muted)]">
                                  응답 계약:{' '}
                                  <span className="font-semibold text-[var(--ink-primary)]">
                                    {ep.contract}
                                  </span>
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="lg:col-span-5">
                          <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-[18px] font-bold text-[var(--ink-primary)]">
                              데이터 모델 &amp; 무결성 제약
                            </h3>
                            <span className="text-[14px] font-medium text-[var(--ink-muted)]">
                              {project.schema.length}개 핵심 저장소
                            </span>
                          </div>

                          <div className="space-y-3.5">
                            {project.schema.map((entity) => (
                              <div
                                key={entity.name}
                                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5"
                              >
                                <code
                                  className="font-mono-tech text-[15.5px] font-bold"
                                  style={{ color: project.accent.hex }}
                                >
                                  {entity.name}
                                </code>
                                <p className="mt-1.5 text-[15.5px] leading-relaxed text-[var(--ink-secondary)]">
                                  {entity.role}
                                </p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {entity.constraints.map((c) => (
                                    <span
                                      key={c}
                                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-soft)]/70 px-3 py-1 text-[13.5px] font-medium text-[var(--ink-primary)]"
                                    >
                                      {c}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: LARGE SINGLE-ARTWORK GALLERY VIEWER + GITHUB EVIDENCE LINKS */}
                  {activeTab === 'preview' && (
                    <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
                      <div className="lg:col-span-8">
                        {activeShot ? (
                          <div className="museum-frame overflow-hidden rounded-2xl p-4 sm:p-5">
                            <div className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white">
                              <AnimatePresence mode="wait">
                                <motion.img
                                  key={activeShot.src}
                                  src={activeShot.src}
                                  alt={activeShot.title}
                                  initial={{ opacity: 0, scale: 1.015 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                  onClick={() => setZoomImage(activeShot)}
                                  className="block h-auto w-full cursor-zoom-in"
                                />
                              </AnimatePresence>

                              <button
                                type="button"
                                onClick={() => setZoomImage(activeShot)}
                                className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#151513]/85 px-4 py-2 text-[13.5px] font-semibold text-white backdrop-blur-sm transition hover:bg-[#151513]"
                              >
                                <ZoomIn className="h-4 w-4" />
                                <span>원본 확대 보기</span>
                              </button>
                            </div>

                            <div className="mt-4 flex flex-col justify-between gap-3 px-1 sm:flex-row sm:items-center">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span
                                    className="font-mono-tech text-[13px] font-bold"
                                    style={{ color: project.accent.hex }}
                                  >
                                    0{shotIndex + 1} / 0{project.screenshots.length}
                                  </span>
                                  <h3 className="text-[19px] font-bold text-[var(--ink-primary)]">
                                    {activeShot.title}
                                  </h3>
                                </div>
                                <p className="mt-1 text-[15.5px] leading-relaxed text-[var(--ink-secondary)]">
                                  {activeShot.caption}
                                </p>
                              </div>

                              <div className="flex shrink-0 items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setShotIndex(
                                      (shotIndex - 1 + project.screenshots.length) %
                                        project.screenshots.length,
                                    )
                                  }
                                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-primary)] transition hover:bg-[var(--surface-soft)]"
                                  aria-label="이전 화면"
                                >
                                  <ChevronLeft className="h-5 w-5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setShotIndex((shotIndex + 1) % project.screenshots.length)
                                  }
                                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-primary)] transition hover:bg-[var(--surface-soft)]"
                                  aria-label="다음 화면"
                                >
                                  <ChevronRight className="h-5 w-5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-5">
                            <div className="overflow-hidden rounded-2xl border border-amber-900/20 bg-[#1B1815] p-4 shadow-xl">
                              <div className="min-h-[420px]">
                                <MyMusicVisualPreview />
                              </div>
                            </div>
                            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4">
                                <strong className="text-[15px] font-bold text-[var(--ink-primary)]">
                                  1. Spring Boot 4.1 + 데몬
                                </strong>
                                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                                  8080 스트리밍·업로드 + 8088 원격 제어 데몬(GUI/Headless) + 4단계 커버 캐시
                                </p>
                              </div>
                              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4">
                                <strong className="text-[15px] font-bold text-[var(--ink-primary)]">
                                  2. Android 네이티브
                                </strong>
                                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                                  33⅓ RPM 턴테이블 · PCM 파동 · 멀티 IP 자동 전환 · SQLite 오프라인 동기화
                                </p>
                              </div>
                              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4">
                                <strong className="text-[15px] font-bold text-[var(--ink-primary)]">
                                  3. Electron 35 Windows
                                </strong>
                                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                                  Preload 격리 데스크톱 플레이어 및 NSIS 설치 파일(MyMusicSetup) 원클릭 빌드
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <aside className="space-y-3.5 lg:sticky lg:top-4 lg:col-span-4">
                        {project.screenshots.length > 0 && (
                          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
                            <p className="text-[12.5px] font-bold text-[var(--ink-muted)]">
                              화면 장면 선택 ({project.screenshots.length})
                            </p>
                            <div className="mt-2 space-y-1.5">
                              {project.screenshots.map((shot, idx) => {
                                const selected = idx === shotIndex
                                return (
                                  <button
                                    key={shot.src}
                                    type="button"
                                    onClick={() => setShotIndex(idx)}
                                    className={`flex w-full items-center gap-2.5 rounded-lg border p-1.5 text-left transition ${
                                      selected
                                        ? 'border-[var(--ink-primary)] bg-[var(--surface-soft)]/70 shadow-xs'
                                        : 'border-[var(--border-subtle)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                                    }`}
                                  >
                                    <img
                                      src={shot.src}
                                      alt={shot.title}
                                      className="h-10 w-18 shrink-0 rounded-md border border-[var(--border-subtle)] bg-white object-cover object-top"
                                    />
                                    <div className="min-w-0">
                                      <span
                                        className="font-mono-tech text-[11px] font-bold"
                                        style={{
                                          color: selected
                                            ? project.accent.hex
                                            : 'var(--ink-muted)',
                                        }}
                                      >
                                        SCENE 0{idx + 1}
                                      </span>
                                      <p className="truncate text-[13.5px] font-bold text-[var(--ink-primary)]">
                                        {shot.title}
                                      </p>
                                    </div>
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        )}

                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
                          <p className="text-[12.5px] font-bold text-[var(--ink-muted)]">
                            GitHub 원본 코드 · 테스트 증거
                          </p>
                          <div className="mt-2 space-y-1.5">
                            {project.evidenceLinks.map((ev) => (
                              <a
                                key={ev.url}
                                href={ev.url}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-soft)]/45 px-3 py-2 text-[13.5px] font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]"
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  <FileCode2
                                    className="h-3.5 w-3.5 shrink-0"
                                    style={{ color: project.accent.hex }}
                                  />
                                  <span className="truncate font-mono-tech text-[12.5px]">
                                    {ev.label}
                                  </span>
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </aside>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Full-Resolution Lightbox Overlay with Smooth Fade & Scale */}
          <AnimatePresence>
            {zoomImage && (
              <motion.div
                key="lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setZoomImage(null)}
                className="fixed inset-0 z-60 flex items-center justify-center bg-black/88 p-4 sm:p-8"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[92dvh] w-full max-w-[1440px] overflow-auto overscroll-contain rounded-2xl border border-white/15 bg-[#151513] text-white"
                >
                  <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#151513] p-4">
                    <div>
                      <p className="text-[16px] font-bold">{zoomImage.title}</p>
                      <p className="mt-0.5 text-[14px] text-zinc-300">{zoomImage.caption}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoomImage(null)}
                      className="rounded-full border border-white/20 p-2 text-zinc-300 hover:text-white"
                      aria-label="확대 이미지 닫기"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>
                  <img
                    src={zoomImage.src}
                    alt={zoomImage.title}
                    className="block h-auto w-full"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
