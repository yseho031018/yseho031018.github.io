import { RoomPanels, CardPages } from '../RoomPanels'
import { useState } from 'react'
import { ArrowUpRight, ExternalLink, FileCode2, ShieldCheck, UserRound } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import {
  DECISION_LOG,
  EVIDENCE_INDEX,
  PROFILE,
  QUALITY_GATES,
  TECH_MATRIX,
} from '../../data/profile'
import { PROJECTS, getProjectBySlug, type ProjectSlug } from '../../data/projects'
import type { ModalTab } from '../ProjectModal'

interface StudyRoomProps {
  onOpenProject: (slug: ProjectSlug, tab?: ModalTab, deepDiveId?: string) => void
}

type StudyTab = 'about' | 'decisions' | 'practice' | 'evidence'

const MY_VALUES: {
  num: string
  title: string
  body: string
  proofLabel: string
  slug: ProjectSlug
  tab: ModalTab
}[] = [
  {
    num: '01',
    title: '정상 흐름보다 실패 조건을 먼저 봅니다',
    body: '기능이 돌아가는지 확인하는 데서 멈추지 않고, 동시 요청·위조·외부 API 지연이 겹칠 때 어떤 데이터가 지켜져야 하는지부터 설계합니다.',
    proofLabel: 'LOST QUEST · 행 잠금 & 456건 테스트',
    slug: 'lost-quest',
    tab: 'deep-dive',
  },
  {
    num: '02',
    title: '팀원이 같은 결과를 확인할 수 있게 합니다',
    body: '보안·스키마·프레임워크 업그레이드 같은 변화도 감으로 넘기지 않고, 통합 테스트와 ERD 문서로 팀원 누구나 검증할 수 있게 남깁니다.',
    proofLabel: 'CodingEdu · Boot 4.1 & Security 테스트',
    slug: 'codingedu',
    tab: 'api-schema',
  },
  {
    num: '03',
    title: '실제 기기에서 확인합니다',
    body: '휴대폰에서 집 PC의 서버를 켜고 음악을 재생하는 과정까지 직접 구현했습니다.',
    proofLabel: 'My Music · 100% 단독 3-플랫폼 완성',
    slug: 'my-music',
    tab: 'architecture',
  },
]

export function StudyRoom({ onOpenProject }: StudyRoomProps) {
  const [tab, setTab] = useState<StudyTab>('about')
  const [techCategoryIdx, setTechCategoryIdx] = useState(0)

  const activeTechGroup = TECH_MATRIX[techCategoryIdx] ?? TECH_MATRIX[0]

  return (
    <div className="exhibit study">
      {/* Compact Room Header + 4 Clean Korean Tabs */}
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5 lg:flex-row lg:items-end">
        <div>
          <p className="text-[14px] font-bold text-[var(--ink-muted)]">
            01　/　개발 기록
          </p>
          <h1 className="mt-1 text-[24px] font-bold tracking-tight text-[var(--ink-primary)] sm:text-[30px]">
            {tab === 'about' && '서버를 설계할 때 지키는 원칙'}
            {tab === 'decisions' && '설계 선택과 그 이유'}
            {tab === 'practice' && '테스트 방법과 사용 기술'}
            {tab === 'evidence' && 'GitHub에서 코드 보기'}
          </h1>
        </div>

        <div className="grid grid-cols-2 items-center gap-1 rounded-2xl sm:inline-flex sm:w-fit sm:flex-wrap sm:rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] p-1">
          {(
            [
              { id: 'about', label: '소개' },
              { id: 'decisions', label: '설계 판단' },
              { id: 'practice', label: '검증 · 기술' },
              { id: 'evidence', label: 'GitHub' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition ${
                tab === item.id
                  ? 'bg-[var(--ink-primary)] text-[var(--canvas)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Tab 0: About Me (Personal Developer Story & 3 Core Values) */}
        {tab === 'about' && (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="study-content"
          >
            <RoomPanels labels={["프로필", "개발 원칙"]}>
            <div className="profile-grid">
              {/* Personal Introduction Story */}
              <div className="studio-card rounded-2xl p-5 lg:col-span-7">
                <div className="flex items-center gap-2 text-[14px] font-bold text-[var(--ink-muted)]">
                  <UserRound className="h-4 w-4 text-[var(--ink-primary)]" />
                  <span>{PROFILE.nameKo} · {PROFILE.nameEn}</span>
                </div>
                <h2 className="mt-2 text-[20px] font-bold leading-snug text-[var(--ink-primary)] sm:text-[22px]">
                  “데이터를 안전하게 지키는 서버를 만듭니다.”
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.72] text-[var(--ink-secondary)]">
                  두 팀에서 백엔드 설계와 테스트를 주도했고, 개인 프로젝트로 음악 서버와 앱을 만들었습니다.
                </p>
              </div>

              {/* Compact Personal Profile Snapshot */}
              <div className="studio-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-5">
                <dl className="divide-y divide-[var(--border-subtle)] text-[14px]">
                  <div className="flex items-baseline justify-between gap-3 py-2 first:pt-0">
                    <dt className="shrink-0 font-semibold text-[var(--ink-muted)]">이름</dt>
                    <dd className="font-bold text-[var(--ink-primary)]">
                      {PROFILE.nameKo} ({PROFILE.nameEn})
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 py-2">
                    <dt className="shrink-0 font-semibold text-[var(--ink-muted)]">주력 분야</dt>
                    <dd className="text-right font-semibold text-[var(--ink-primary)]">
                      Java 21/25 · Spring Boot 백엔드
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 py-2">
                    <dt className="shrink-0 font-semibold text-[var(--ink-muted)]">핵심 강점</dt>
                    <dd className="text-right font-medium text-[var(--ink-secondary)]">
                      동시성 제어 · 방어적 보안 · 외부 장애 격리
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 py-2 last:pb-0">
                    <dt className="shrink-0 font-semibold text-[var(--ink-muted)]">일하는 방식</dt>
                    <dd className="text-right font-medium text-[var(--ink-secondary)]">
                      제약 정의 → 구현 → 자동화 테스트 검증
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* 3 Personal Engineering Values Linked to Real Projects */}
            <div className="values">
              <CardPages columns={3}>
                {MY_VALUES.map((val) => {
                  const proj = getProjectBySlug(val.slug)
                  return (
                    <button
                      key={val.num}
                      type="button"
                      onClick={() => onOpenProject(val.slug, val.tab)}
                      className="studio-card group flex flex-col justify-between overflow-hidden rounded-2xl text-left transition hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                    >
                      <div
                        className="h-1 w-full"
                        style={{ backgroundColor: proj?.accent.hex ?? 'var(--ink-primary)' }}
                      />
                      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                        <div>
                          <span
                            className="font-editorial text-3xl leading-none italic"
                            style={{ color: proj?.accent.hex }}
                          >
                            {val.num}
                          </span>
                          <h3 className="mt-2 text-[16.5px] font-bold leading-snug text-[var(--ink-primary)]">
                            {val.title}
                          </h3>
                          <p className="mt-1.5 text-[14px] leading-[1.64] text-[var(--ink-secondary)]">
                            {val.body}
                          </p>
                        </div>

                        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-[14px] font-semibold text-[var(--ink-primary)]">
                          <span className="text-left">{val.proofLabel}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition group-hover:text-[var(--ink-primary)]" />
                        </div>
                      </div>
                    </button>
                  )
                })}
              </CardPages>
            </div>
            </RoomPanels>
          </motion.div>
        )}

        {/* Tab 1: 3x2 Single-Screen Decision Card Grid */}
        {tab === 'decisions' && (
          <motion.div
            key="decisions"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="study-cards"
          >
            <CardPages columns={3}>
              {DECISION_LOG.map((row) => {
                const proj = getProjectBySlug(row.projectSlug)
                return (
                  <button
                    key={row.decision}
                    type="button"
                    onClick={() => onOpenProject(row.projectSlug, 'deep-dive')}
                    className="studio-card group flex flex-col justify-between overflow-hidden rounded-xl text-left transition hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                  >
                    <div
                      className="h-1 w-full"
                      style={{ backgroundColor: proj?.accent.hex ?? 'var(--ink-primary)' }}
                    />
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--ink-muted)]">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: proj?.accent.hex }}
                            />
                            <span>{row.project}</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition group-hover:text-[var(--ink-primary)]" />
                        </div>
                        <h2 className="mt-1.5 text-[15.5px] font-bold leading-snug text-[var(--ink-primary)]">
                          {row.decision}
                        </h2>
                      </div>

                      <div className="mt-3 space-y-1.5 border-t border-[var(--border-subtle)] pt-2.5 text-[14px] leading-snug">
                        <p className="text-[var(--ink-primary)]">
                          <strong className="mr-1 text-[14px] text-[var(--ink-muted)]">선택</strong>
                          {row.reason}
                        </p>
                        <p className="text-[var(--ink-secondary)]">
                          <strong className="mr-1 text-[14px] text-[var(--ink-muted)]">한계</strong>
                          {row.tradeoffAndNext}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </CardPages>
          </motion.div>
        )}

        {/* Tab 2: 4 Quality Gates + Category-Tab 2x2 Tech Cards */}
        {tab === 'practice' && (
          <motion.div
            key="practice"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="study-content"
          >
            <RoomPanels labels={["테스트", "사용 기술"]}>
            <div className="quality">
              <CardPages columns={4}>
                {QUALITY_GATES.map((gate) => (
                  <div key={gate.layer} className="studio-card rounded-xl px-3.5 py-3">
                    <div className="flex items-center gap-1.5 font-mono-tech text-[14px] font-bold text-[var(--ink-primary)]">
                      <ShieldCheck className="h-3.5 w-3.5 text-teal-700 dark:text-teal-300" />
                      <span>{gate.layer}</span>
                    </div>
                    <p className="mt-1 text-[14px] leading-snug text-[var(--ink-primary)]">
                      {gate.target}
                    </p>
                    <p className="font-mono-tech mt-1 text-[14px] text-[var(--ink-muted)]">
                      {gate.tools}
                    </p>
                  </div>
                ))}
              </CardPages>
            </div>

            <div className="tech-picker">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {TECH_MATRIX.map((group, idx) => {
                  const selected = idx === techCategoryIdx
                  return (
                    <button
                      key={group.category}
                      type="button"
                      onClick={() => setTechCategoryIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition ${
                        selected
                          ? 'bg-[var(--ink-primary)] text-[var(--canvas)]'
                          : 'border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {group.category}
                    </button>
                  )
                })}
              </div>
              <span className="hidden text-[14px] text-[var(--ink-muted)] md:inline">
                {activeTechGroup.description}
              </span>
            </div>

            <div className="tech-list">
              <CardPages columns={2}>
                {activeTechGroup.items.map((item) => (
                  <div key={item.name} className="studio-card rounded-xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[16px] font-bold text-[var(--ink-primary)]">
                        {item.name}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.projects.map((slug) => {
                          const proj = PROJECTS.find((p) => p.slug === slug)
                          if (!proj) return null
                          return (
                            <button
                              key={slug}
                              type="button"
                              onClick={() => onOpenProject(slug, 'architecture')}
                              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-soft)]/70 px-2.5 py-0.5 text-[14px] font-semibold text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: proj.accent.hex }}
                              />
                              <span>{proj.title}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                      {item.evidence}
                    </p>
                  </div>
                ))}
              </CardPages>
            </div>
            </div>
            </RoomPanels>
          </motion.div>
        )}

        {/* Tab 3: 4x2 Single-Screen GitHub Evidence Archive */}
        {tab === 'evidence' && (
          <motion.div
            key="evidence"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="study-cards"
          >
            <CardPages columns={4}>
              {EVIDENCE_INDEX.map((ev) => {
                const proj = getProjectBySlug(ev.projectSlug)
                return (
                  <a
                    key={ev.url}
                    href={ev.url}
                    target="_blank"
                    rel="noreferrer"
                    className="studio-card group flex flex-col justify-between overflow-hidden rounded-xl transition hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                  >
                    <div
                      className="h-1 w-full"
                      style={{ backgroundColor: proj?.accent.hex ?? 'var(--ink-primary)' }}
                    />
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--ink-muted)]">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: proj?.accent.hex }}
                            />
                            <span>{ev.project}</span>
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-muted)] transition group-hover:text-[var(--ink-primary)]" />
                        </div>

                        <div className="mt-2 flex items-center gap-1.5 font-mono-tech text-[14px] font-bold text-[var(--ink-primary)] group-hover:underline">
                          <FileCode2
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: proj?.accent.hex }}
                          />
                          <span className="text-left">{ev.label}</span>
                        </div>

                        <p className="mt-1.5 text-[14px] leading-snug text-[var(--ink-secondary)]">
                          {ev.detail}
                        </p>
                      </div>

                      <div className="font-mono-tech mt-3 text-[14px] font-semibold text-[var(--ink-muted)]">
                        {ev.category}
                      </div>
                    </div>
                  </a>
                )
              })}
            </CardPages>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
