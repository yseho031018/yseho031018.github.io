import { RoomPanels } from '../RoomPanels'
import { Code2, Cpu, Disc3, Github, Layers, Radio, ShieldAlert } from 'lucide-react'
import type { ProjectCaseStudy } from '../../data/projects'
import type { ExhibitionRoom } from '../../data/rooms'
import { MyMusicVisualPreview } from '../MyMusicVisualPreview'
import type { ModalTab } from '../ProjectModal'

interface MyMusicHallProps {
  room: ExhibitionRoom
  project: ProjectCaseStudy
  isDark: boolean
  onOpenModal: (tab: ModalTab) => void
}

const SOLO_MODULES = [
  {
    icon: Disc3,
    code: '01 · ZERO-DB',
    title: '목록이 바뀌어도 같은 곡 찾기',
    desc: '파일명으로 ID를 만들어 순서가 바뀌어도 곡을 찾습니다.',
  },
  {
    icon: Radio,
    code: '02 · 4-TIER CACHE',
    title: '앨범 커버 자동으로 찾기',
    desc: '음원과 폴더, 캐시에 이미지가 없으면 온라인에서 내려받습니다.',
  },
  {
    icon: Cpu,
    code: '03 · DUAL DAEMON',
    title: '휴대폰으로 서버 켜고 끄기',
    desc: '서버를 끌 때 하위 프로세스도 종료합니다.',
  },
] as const

export function MyMusicHall({ room, project, isDark, onOpenModal }: MyMusicHallProps) {
  const accentText = isDark ? room.theme.accentTextDark : room.theme.accentTextLight

  return (
    <div className="exhibit music">
      {/* Slim Full-Width Horizontal Header */}
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span
            className="font-editorial text-4xl leading-none italic"
            style={{ color: accentText }}
          >
            {room.number}
          </span>
          <h1 className="text-[28px] font-bold leading-tight tracking-tight text-[var(--ink-primary)] sm:text-[32px]">
            {project.title}
          </h1>
          <span className="text-[15px] font-semibold" style={{ color: accentText }}>
            1인 개발 · 서버와 앱 2종
          </span>
        </div>

        <div className="hall-actions flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenModal('architecture')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ink-primary)] px-3.5 py-2 text-[14px] font-semibold text-[var(--canvas)] transition hover:opacity-90"
          >
            <Layers className="h-4 w-4" />
            <span>구조 해설</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('deep-dive')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-[14px] font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--surface-soft)]"
          >
            <Code2 className="h-4 w-4" style={{ color: accentText }} />
            <span>코드</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('api-schema')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-[14px] font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--surface-soft)]"
          >
            <ShieldAlert className="h-4 w-4" style={{ color: accentText }} />
            <span>API · 오류</span>
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
            aria-label="My Music GitHub 저장소"
          >
            <Github className="h-4.5 w-4.5" />
          </a>
        </div>
      </div>

      {/* Main Split: Dark Acoustic Console (8 cols) + Compact Blueprint Rail (4 cols) */}
      <RoomPanels labels={["플레이어","구현 방식"]}>
        <div className="flex flex-col lg:col-span-8">
          <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-amber-900/20 bg-[#1B1815] p-3 shadow-xl sm:p-3.5">
            <div className="flex-1">
              <MyMusicVisualPreview compact />
            </div>
            
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2.5 lg:col-span-4">
          <div className="module-list space-y-2.5">
            {SOLO_MODULES.map((mod) => {
              const Icon = mod.icon
              return (
                <div
                  key={mod.code}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/92 px-4 py-3"
                >
                  <div
                    className="flex items-center gap-1.5 font-mono-tech text-[14px] font-bold"
                    style={{ color: accentText }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{mod.code}</span>
                  </div>
                  <h2 className="mt-1 text-[15.5px] font-bold text-[var(--ink-primary)]">
                    {mod.title}
                  </h2>
                  <p className="mt-1 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                    {mod.desc}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="music-metrics grid grid-cols-3 gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-soft)]/70 px-3 py-2.5 text-center">
            {project.metrics.slice(0, 3).map((m) => (
              <div key={m.label}>
                <div className="font-mono-tech text-[17px] font-bold text-[var(--ink-primary)]">
                  {m.value}
                </div>
                <div className="text-[14px] font-medium text-[var(--ink-muted)]">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </RoomPanels>
    </div>
  )
}
