import { RoomPanels } from '../RoomPanels'
import { useState } from 'react'
import { Code2, Database, ExternalLink, Github, Layers } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { ProjectCaseStudy } from '../../data/projects'
import type { ExhibitionRoom } from '../../data/rooms'
import type { ModalTab } from '../ProjectModal'

interface CodingEduHallProps {
  room: ExhibitionRoom
  project: ProjectCaseStudy
  isDark: boolean
  onOpenModal: (tab: ModalTab, shotIndex?: number) => void
}

const STUDIO_TABS = ['홈', '강의실', '챌린지', '마이페이지', '관리자']

const TECHNICAL_PILLARS = [
  {
    id: 'csrf',
    tag: 'Security 6',
    title: '첫 요청부터 정상적으로 저장하기',
    body: '화면을 열 때 CSRF 쿠키를 발급해 첫 저장이 거부되는 문제를 해결했습니다.',
  },
  {
    id: 'schema',
    tag: '16 Tables',
    title: '학습 기록 중복 방지',
    body: 'DB에 복합 UNIQUE 제약을 걸어 강의 완료와 챌린지 참여를 한 번만 기록합니다.',
  },
  {
    id: 'boot4',
    tag: 'Boot 4.1 · AI',
    title: 'AI 응답이 늦어질 때의 대처',
    body: 'Gemini 응답이 늦으면 다음 모델로 전환해 다른 학습 기능의 지연을 줄입니다.',
  },
] as const

export function CodingEduHall({ room, project, isDark, onOpenModal }: CodingEduHallProps) {
  const [shotIndex, setShotIndex] = useState(0)
  const [pillarIndex, setPillarIndex] = useState(0)

  const shots = project.screenshots
  const activeShot = shots[shotIndex] ?? shots[0]
  const activePillar = TECHNICAL_PILLARS[pillarIndex]
  const accentText = isDark ? room.theme.accentTextDark : room.theme.accentTextLight

  return (
    <div className="exhibit coding">
      <RoomPanels labels={["개요","서비스 화면"]}>
        {/* Left 5 cols: Editorial Story & Compact 3-Pillar Selector */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
              <div className="flex items-baseline gap-2.5">
                <span
                  className="font-editorial text-4xl leading-none italic"
                  style={{ color: accentText }}
                >
                  {room.number}
                </span>
                <span className="text-[14px] font-bold" style={{ color: accentText }}>
                  팀 프로젝트
                </span>
              </div>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[14px] font-bold text-white transition hover:opacity-90"
                  style={{ backgroundColor: room.theme.accentHex }}
                >
                  <span>라이브 데모</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <h1 className="mt-2.5 text-[30px] font-bold leading-tight tracking-tight text-[var(--ink-primary)] sm:text-[34px]">
              {project.title}
            </h1>
            <p className="mt-1 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              강의와 퀴즈를 잇는 학습 플랫폼입니다. Spring Boot 4.1 전환과 학습 기록 중복 방지를 맡았습니다.
            </p>

            {/* Compact Interactive 3-Pillar Accordion */}
            <div className="mt-3.5 space-y-2">
              {TECHNICAL_PILLARS.map((pillar, idx) => {
                const selected = idx === pillarIndex
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    aria-expanded={selected}
                    onClick={() => setPillarIndex(idx)}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-left transition ${
                      selected
                        ? 'border-[var(--border-strong)] bg-[var(--surface)] shadow-xs'
                        : 'border-[var(--border-subtle)] bg-[var(--surface)]/55 hover:bg-[var(--surface)]/85'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15px] font-bold text-[var(--ink-primary)]">
                        {pillar.title}
                      </span>
                      <span
                        className="rounded-md px-2 py-0.5 font-mono-tech text-[14px] font-semibold"
                        style={{
                          backgroundColor: selected
                            ? isDark
                              ? 'rgba(129,140,248,0.18)'
                              : 'rgba(79,70,229,0.11)'
                            : 'var(--surface-soft)',
                          color: selected ? accentText : 'var(--ink-muted)',
                        }}
                      >
                        {pillar.tag}
                      </span>
                    </div>
                    {selected && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]"
                      >
                        {activePillar.body}
                      </motion.p>
                    )}
                  </button>
                )
              })}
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
              <Database className="h-4 w-4" style={{ color: accentText }} />
              <span>DB · 오류</span>
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
              aria-label="CodingEdu GitHub 저장소"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        {/* Right 7 cols: Studio Browser Window + Slim Metrics */}
        <div className="screen-column">
          <div className="museum-frame overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface-soft)]/70 px-3.5 py-2">
              <div className="flex flex-wrap items-center gap-1">
                {shots.map((shot, idx) => {
                  const active = idx === shotIndex
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setShotIndex(idx)}
                      className={`rounded-lg px-2.5 py-1 text-[14px] font-semibold transition ${
                        active
                          ? 'bg-[var(--surface)] text-[var(--ink-primary)] shadow-xs'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {STUDIO_TABS[idx] ?? `화면 ${idx + 1}`}
                    </button>
                  )
                })}
              </div>
              <span className="hidden font-mono-tech text-[14px] text-[var(--ink-muted)] sm:inline">
                Boot 4.1.1 · 14 컨트롤러 · 16 테이블
              </span>
            </div>

            <div className="screen-body p-2.5 sm:p-3">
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
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    style={{ objectPosition: `center ${activeShot.previewY ?? 0}%` }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
              </button>

              <div className="mt-2 flex flex-col justify-between gap-1 px-1 sm:flex-row sm:items-center">
                <p className="text-[15px] font-bold text-[var(--ink-primary)]">
                  {activeShot.title}
                </p>
                <p className="text-[14px] text-[var(--ink-muted)]">{activeShot.caption}</p>
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {project.metrics.slice(0, 3).map((metric) => (
              <div
                key={metric.label}
                className="flex items-baseline justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/90 px-3.5 py-2.5"
              >
                <span className="text-[14px] font-semibold text-[var(--ink-muted)]">
                  {metric.label}
                </span>
                <span
                  className="font-mono-tech text-[18px] font-bold"
                  style={{ color: accentText }}
                >
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </RoomPanels>
    </div>
  )
}
