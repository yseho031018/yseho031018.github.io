import { ExhibitionPrint } from '../ExhibitionPrint'
import { RoomPanels } from '../RoomPanels'
import { useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileDown,
  Github,
  Globe,
  Link2,
  Mail,
  RotateCcw,
} from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { PROJECTS } from '../../data/projects'
import type { RoomId } from '../../data/rooms'

interface EpilogueRoomProps {
  onGoToRoom: (id: RoomId) => void
}

export function EpilogueRoom({ onGoToRoom }: EpilogueRoomProps) {
  const [copiedKey, setCopiedKey] = useState<'email' | 'url' | null>(null)

  const handleCopy = async (text: string, key: 'email' | 'url') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 2200)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="exhibit closing">
      <RoomPanels labels={["마무리","저장소"]}>
        {/* Left 6 cols: Original Exhibition Exit & Monograph Box */}
        <div className="lg:col-span-6">
          <p className="text-[14px] font-bold text-[var(--ink-muted)]">
            05　/　에필로그
          </p>
          <h1 className="mt-2.5 text-[30px] font-bold leading-[1.18] tracking-tight text-[var(--ink-primary)] sm:text-[38px]">
            관람해 주셔서<br />고맙습니다.
          </h1>
          <p className="mt-4 text-[16px] leading-[1.72] text-[var(--ink-secondary)]">
            백엔드 개발자 <strong className="font-bold text-[var(--ink-primary)]">윤세호</strong>입니다.
            각 작품의 소스 코드와 테스트는 GitHub에 정리했습니다.
          </p>

          {/* Distinct Separate Monograph PDF Card */}
          <div className="mt-5 flex flex-col justify-between gap-3.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[14px] font-bold text-blue-700 dark:text-blue-400">
                <BookOpen className="h-4 w-4" />
                <span>입사지원용 PDF</span>
              </div>
              <p className="mt-1 text-[16.5px] font-bold text-[var(--ink-primary)]">
                백엔드 포트폴리오 (15쪽)
              </p>
              <p className="mt-0.5 text-[14px] text-[var(--ink-muted)]">
                세 프로젝트의 설계 과정과 구현 내용을 한 파일에 담았습니다.
              </p>
            </div>
            <a
              href={PROFILE.pdfUrl}
              download={PROFILE.pdfFileName}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--ink-primary)] px-5 py-3 text-[15px] font-semibold text-[var(--canvas)] transition hover:opacity-90"
            >
              <FileDown className="h-4.5 w-4.5" />
              <span>PDF 받기</span>
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-[15px] font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--surface-soft)]"
            >
              <Github className="h-4.5 w-4.5" />
              <span>GitHub 프로필</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {PROFILE.email && (
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-3 text-[15px] font-semibold text-[var(--ink-primary)]"
              >
                {copiedKey === 'email' ? (
                  <Check className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400" />
                ) : (
                  <Mail className="h-4.5 w-4.5 text-[var(--ink-muted)]" />
                )}
                <span>{copiedKey === 'email' ? '이메일 복사됨' : PROFILE.email}</span>
                <Copy className="h-4 w-4 text-[var(--ink-muted)]" />
              </button>
            )}

            <button
              type="button"
              onClick={() => handleCopy(window.location.href, 'url')}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-3 text-[15px] font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]"
            >
              {copiedKey === 'url' ? (
                <Check className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400" />
              ) : (
                <Link2 className="h-4.5 w-4.5 text-[var(--ink-muted)]" />
              )}
              <span>{copiedKey === 'url' ? '링크 복사됨' : '링크 복사'}</span>
            </button>

            {PROFILE.blogUrl && (
              <a
                href={PROFILE.blogUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-3 text-[15px] font-semibold text-[var(--ink-primary)]"
              >
                <Globe className="h-4.5 w-4.5" />
                <span>블로그</span>
              </a>
            )}
          </div>
        </div>

        {/* Right 6 cols: Color-Coded Exhibition Revisit Catalog */}
        <div className="lg:col-span-6">
          <div className="studio-card rounded-2xl p-6 sm:p-7">
            <p className="text-[15px] font-bold text-[var(--ink-muted)]">
              작품 목록과 소스 코드
            </p>
            <div className="mt-4 space-y-3">
              {PROJECTS.map((project) => (
                <div
                  key={project.slug}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--canvas)]/55 p-4"
                >
                  <button
                    type="button"
                    onClick={() => onGoToRoom(project.slug)}
                    className="archive-entry"
                  >
                    <ExhibitionPrint slug={project.slug} />
                    <span>
                      <strong>{project.title}</strong>
                      <span className="archive-period">{project.period}</span>
                      <span className="archive-description">{project.subtitle}</span>
                    </span>
                  </button>

                  <a
                    href={project.githubUrl}
                    aria-label={project.title + " GitHub 저장소"}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2 text-[14px] font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>

            <div className="closing-footer mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <span className="text-[14px] text-[var(--ink-muted)]">
                © 2026 {PROFILE.nameKo} ({PROFILE.nameEn})
              </span>
              <button
                type="button"
                onClick={() => onGoToRoom('lobby')}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--ink-primary)] hover:underline"
              >
                <RotateCcw className="h-4 w-4" />
                <span>전시 입구로</span>
              </button>
            </div>
          </div>
        </div>
      </RoomPanels>
    </div>
  )
}
