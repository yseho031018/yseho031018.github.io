import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  ShieldAlert,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { ArchitectureEdge, ArchitectureNode, ProjectCaseStudy } from '../data/projects'

interface ArchitectureDiagramProps {
  project: ProjectCaseStudy
  isDark: boolean
}

const LAYER_META: Record<
  ArchitectureNode['layer'],
  { label: string; color: string; dotClass: string; pillClass: string }
> = {
  client: {
    label: '클라이언트',
    color: '#0284C7',
    dotClass: 'bg-sky-600',
    pillClass:
      'border-sky-600/20 bg-sky-600/10 text-sky-800 dark:border-sky-400/25 dark:bg-sky-400/12 dark:text-sky-300',
  },
  edge: {
    label: '보안 · 제어',
    color: '#7C3AED',
    dotClass: 'bg-violet-600',
    pillClass:
      'border-violet-600/20 bg-violet-600/10 text-violet-800 dark:border-violet-400/25 dark:bg-violet-400/12 dark:text-violet-300',
  },
  core: {
    label: '핵심 서버',
    color: '#0D9488',
    dotClass: 'bg-teal-600',
    pillClass:
      'border-teal-600/20 bg-teal-600/10 text-teal-800 dark:border-teal-400/25 dark:bg-teal-400/12 dark:text-teal-300',
  },
  data: {
    label: '저장 · 캐시',
    color: '#D97706',
    dotClass: 'bg-amber-600',
    pillClass:
      'border-amber-600/20 bg-amber-600/10 text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/12 dark:text-amber-300',
  },
  external: {
    label: '외부 격리',
    color: '#E11D48',
    dotClass: 'bg-rose-600',
    pillClass:
      'border-rose-600/20 bg-rose-600/10 text-rose-800 dark:border-rose-400/25 dark:bg-rose-400/12 dark:text-rose-300',
  },
}

type ColumnKey = 'client' | 'server' | 'storage'

function assignColumn(node: ArchitectureNode): ColumnKey {
  if (node.layer === 'client') return 'client'
  if (node.layer === 'data' || node.layer === 'external' || node.id === 'police-guard') {
    return 'storage'
  }
  return 'server'
}

export function ArchitectureDiagram({ project }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(
    project.architectureNodes[1]?.id ?? project.architectureNodes[0]?.id ?? '',
  )

  useEffect(() => {
    setSelectedId(project.architectureNodes[1]?.id ?? project.architectureNodes[0]?.id ?? '')
  }, [project.slug, project.architectureNodes])

  const selectedIndex = Math.max(
    0,
    project.architectureNodes.findIndex((n) => n.id === selectedId),
  )
  const activeNode = project.architectureNodes[selectedIndex] ?? project.architectureNodes[0]
  const nodeMap = new Map(project.architectureNodes.map((n) => [n.id, n]))

  const stepNode = (delta: number) => {
    const total = project.architectureNodes.length
    const nextIdx = (selectedIndex + delta + total) % total
    setSelectedId(project.architectureNodes[nextIdx].id)
  }

  // Partition nodes into 3 wide balanced columns
  const clientNodes = project.architectureNodes.filter((n) => assignColumn(n) === 'client')
  const serverNodes = project.architectureNodes.filter((n) => assignColumn(n) === 'server')
  const storageNodes = project.architectureNodes.filter((n) => assignColumn(n) === 'storage')

  const dataNodes = storageNodes.filter((n) => n.layer === 'data')
  const externalZoneNodes = storageNodes.filter((n) => n.layer !== 'data')

  const incomingEdges = project.architectureEdges.filter((e) => e.to === activeNode.id)
  const outgoingEdges = project.architectureEdges.filter((e) => e.from === activeNode.id)
  const connectedIds = new Set<string>([
    ...incomingEdges.map((e) => e.from),
    ...outgoingEdges.map((e) => e.to),
  ])

  const findEdgeBetween = (fromId: string, toId: string): ArchitectureEdge | undefined =>
    project.architectureEdges.find((e) => e.from === fromId && e.to === toId)

  const getCrossEdgesForNode = (nodeId: string, dir: 'out' | 'in') =>
    project.architectureEdges.filter((e) => {
      const fromCol = nodeMap.get(e.from) ? assignColumn(nodeMap.get(e.from)!) : null
      const toCol = nodeMap.get(e.to) ? assignColumn(nodeMap.get(e.to)!) : null
      if (!fromCol || !toCol || fromCol === toCol) return false
      return dir === 'out' ? e.from === nodeId : e.to === nodeId
    })

  const activeLayer = LAYER_META[activeNode.layer]

  const renderNodeCard = (
    node: ArchitectureNode,
    badgeEdges?: { dir: 'in' | 'out'; edges: ArchitectureEdge[] },
  ) => {
    const isSelected = node.id === activeNode.id
    const isConnected = connectedIds.has(node.id)
    const meta = LAYER_META[node.layer]

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => setSelectedId(node.id)}
        className={`group relative w-full rounded-xl border px-3.5 py-2.5 text-left transition ${
          isSelected
            ? 'border-transparent bg-[var(--surface)] shadow-md'
            : isConnected
              ? 'border-[var(--border-strong)] bg-[var(--surface)] shadow-xs'
              : 'border-[var(--border-subtle)] bg-[var(--surface)]/90 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]'
        }`}
        style={
          isSelected
            ? {
                boxShadow: `0 0 0 2.5px ${project.accent.hex}, 0 8px 20px rgba(15, 23, 42, 0.08)`,
              }
            : undefined
        }
      >
        <span
          className="absolute top-2.5 bottom-2.5 left-0 w-1.5 rounded-r-full"
          style={{ backgroundColor: meta.color }}
        />

        <div className="pl-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-bold" style={{ color: meta.color }}>
              {meta.label}
            </span>
            {isSelected && (
              <span
                className="rounded-full px-2 py-0.5 text-[11px] font-bold text-white"
                style={{ backgroundColor: project.accent.hex }}
              >
                선택됨
              </span>
            )}
            {!isSelected && isConnected && (
              <span className="rounded-full bg-[var(--surface-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
                연결됨
              </span>
            )}
          </div>

          <h4 className="mt-0.5 text-[16.5px] font-bold leading-snug text-[var(--ink-primary)]">
            {node.label}
          </h4>

          <p className="font-mono-tech mt-0.5 text-[12.5px] font-medium text-[var(--ink-muted)]">
            {node.sublabel}
          </p>

          {badgeEdges && badgeEdges.edges.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-1.5">
              {badgeEdges.edges.map((edge, i) => {
                const isEdgeActive = edge.from === activeNode.id || edge.to === activeNode.id
                return (
                  <span
                    key={`${edge.from}-${edge.to}-${i}`}
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono-tech text-[11.5px] font-semibold transition ${
                      isEdgeActive
                        ? 'border-transparent text-white'
                        : 'border-[var(--border-subtle)] bg-[var(--surface-soft)]/75 text-[var(--ink-secondary)]'
                    }`}
                    style={isEdgeActive ? { backgroundColor: project.accent.hex } : undefined}
                  >
                    <span>{badgeEdges.dir === 'in' ? '←' : '→'}</span>
                    <span>{edge.label ?? '연결'}</span>
                  </span>
                )
              })}
            </div>
          )}
        </div>
      </button>
    )
  }

  const renderVerticalConnector = (edge: ArchitectureEdge) => {
    const isHighlighted = edge.from === activeNode.id || edge.to === activeNode.id
    return (
      <div className="flex flex-col items-center py-1">
        <div
          className={`h-1.5 w-px ${edge.dashed ? 'border-l-2 border-dashed' : ''}`}
          style={{
            backgroundColor: edge.dashed
              ? 'transparent'
              : isHighlighted
                ? project.accent.hex
                : 'var(--border-strong)',
            borderColor: edge.dashed
              ? isHighlighted
                ? project.accent.hex
                : 'var(--border-strong)'
              : undefined,
          }}
        />
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono-tech text-[12px] font-semibold transition ${
            isHighlighted
              ? 'border-transparent text-white'
              : 'border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--ink-primary)]'
          }`}
          style={isHighlighted ? { backgroundColor: project.accent.hex } : undefined}
        >
          <ArrowDown className="h-3 w-3" />
          <span>{edge.label}</span>
        </span>
        <div
          className={`h-1.5 w-px ${edge.dashed ? 'border-l-2 border-dashed' : ''}`}
          style={{
            backgroundColor: edge.dashed
              ? 'transparent'
              : isHighlighted
                ? project.accent.hex
                : 'var(--border-strong)',
            borderColor: edge.dashed
              ? isHighlighted
                ? project.accent.hex
                : 'var(--border-strong)'
              : undefined,
          }}
        />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Full-Width 3-Column Interactive Flow Board */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]">
        {/* Header + Complete 5-Layer Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-5 py-2.5">
          <div>
            <span className="text-[15.5px] font-bold text-[var(--ink-primary)]">
              시스템 구성도 — {project.title}
            </span>
            <span className="ml-3 hidden text-[13px] text-[var(--ink-muted)] md:inline">
              각 카드를 클릭하면 하단에 구현 파일과 보안·성능 정책이 표시됩니다
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-semibold text-[var(--ink-secondary)]">
            {(Object.keys(LAYER_META) as ArchitectureNode['layer'][]).map((key) => (
              <span key={key} className="inline-flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${LAYER_META[key].dotClass}`} />
                <span>{LAYER_META[key].label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Wide 3-Column Flow Canvas */}
        <div className="bg-[var(--canvas)]/70 p-3.5 sm:p-4">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_32px_minmax(0,1.08fr)_32px_minmax(0,1.12fr)] lg:items-stretch">
            {/* COLUMN 1: CLIENT / ENTRY */}
            <div className="flex flex-col">
              <div className="mb-2 flex items-center gap-2 border-b border-[var(--border-subtle)] pb-1.5 font-mono-tech text-[12px] font-bold text-[var(--ink-muted)]">
                <span className="h-2 w-2 rounded-full bg-sky-600" />
                <span>01 · 클라이언트 진입</span>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-2.5">
                {clientNodes.map((node) =>
                  renderNodeCard(node, {
                    dir: 'out',
                    edges: getCrossEdgesForNode(node.id, 'out'),
                  }),
                )}
              </div>
            </div>

            {/* Arrow Divider 1 -> 2 */}
            <div className="hidden items-center justify-center lg:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] shadow-xs">
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>

            {/* COLUMN 2: SECURITY & CORE SERVER */}
            <div className="flex flex-col">
              <div className="mb-2 flex items-center gap-2 border-b border-[var(--border-subtle)] pb-1.5 font-mono-tech text-[12px] font-bold text-[var(--ink-muted)]">
                <span className="h-2 w-2 rounded-full bg-teal-600" />
                <span>02 · 보안 · 핵심 백엔드</span>
              </div>
              <div className="flex flex-1 flex-col justify-center">
                {serverNodes.map((node, idx) => {
                  const nextNode = serverNodes[idx + 1]
                  const verticalEdge = nextNode ? findEdgeBetween(node.id, nextNode.id) : undefined
                  return (
                    <div key={node.id}>
                      {renderNodeCard(node)}
                      {verticalEdge && renderVerticalConnector(verticalEdge)}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Arrow Divider 2 -> 3 */}
            <div className="hidden items-center justify-center lg:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] shadow-xs">
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>

            {/* COLUMN 3: DATA STORAGE & ISOLATED EXTERNAL ZONE */}
            <div className="flex flex-col">
              <div className="mb-2 flex items-center gap-2 border-b border-[var(--border-subtle)] pb-1.5 font-mono-tech text-[12px] font-bold text-[var(--ink-muted)]">
                <span className="h-2 w-2 rounded-full bg-amber-600" />
                <span>03 · 데이터 저장 · 외부 격리</span>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-2.5">
                {dataNodes.map((node) =>
                  renderNodeCard(node, {
                    dir: 'in',
                    edges: getCrossEdgesForNode(node.id, 'in'),
                  }),
                )}

                {externalZoneNodes.length > 0 && (
                  <div className="rounded-xl border border-dashed border-rose-500/45 bg-rose-500/[0.04] p-2.5 dark:border-rose-400/35 dark:bg-rose-400/[0.06]">
                    <div className="mb-1.5 flex items-center gap-1.5 px-1 text-[11.5px] font-bold text-rose-700 dark:text-rose-300">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      <span>외부 장애 격리 경계 (핵심 DB 트랜잭션과 분리)</span>
                    </div>
                    <div>
                      {externalZoneNodes.map((node, idx) => {
                        const nextNode = externalZoneNodes[idx + 1]
                        const verticalEdge = nextNode
                          ? findEdgeBetween(node.id, nextNode.id)
                          : undefined
                        const incomingCross = getCrossEdgesForNode(node.id, 'in')
                        return (
                          <div key={node.id}>
                            {renderNodeCard(
                              node,
                              incomingCross.length > 0
                                ? { dir: 'in', edges: incomingCross }
                                : undefined,
                            )}
                            {verticalEdge && renderVerticalConnector(verticalEdge)}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal 3-Column Selected Node Inspector (Spacious & Easy to Scan) */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-0.5 text-[13px] font-semibold ${activeLayer.pillClass}`}
            >
              {activeLayer.label}
            </span>
            <h4 className="text-[20px] font-bold text-[var(--ink-primary)]">{activeNode.label}</h4>
            <span className="font-mono-tech text-[13.5px] text-[var(--ink-muted)]">
              {activeNode.sublabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepNode(-1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--ink-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              aria-label="이전 구성 요소"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono-tech px-1 text-[13.5px] font-semibold text-[var(--ink-muted)]">
              {selectedIndex + 1} / {project.architectureNodes.length}
            </span>
            <button
              type="button"
              onClick={() => stepNode(1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--ink-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              aria-label="다음 구성 요소"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${project.slug}-${activeNode.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {/* Role & Connected Flow (5 cols) */}
            <div className="lg:col-span-5">
              <p className="text-[15.5px] leading-[1.72] text-[var(--ink-primary)]">
                {activeNode.summary}
              </p>

              {(incomingEdges.length > 0 || outgoingEdges.length > 0) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {incomingEdges.map((edge, idx) => {
                    const src = nodeMap.get(edge.from)
                    if (!src) return null
                    return (
                      <button
                        key={`in-${idx}`}
                        type="button"
                        onClick={() => setSelectedId(src.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-soft)]/70 px-3 py-1.5 text-[13px] font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)]"
                      >
                        <span className="text-[var(--ink-muted)]">← 입력</span>
                        <span>{src.label}</span>
                        {edge.label && (
                          <span className="font-mono-tech text-[12px] text-[var(--ink-muted)]">
                            ({edge.label})
                          </span>
                        )}
                      </button>
                    )
                  })}
                  {outgoingEdges.map((edge, idx) => {
                    const dst = nodeMap.get(edge.to)
                    if (!dst) return null
                    return (
                      <button
                        key={`out-${idx}`}
                        type="button"
                        onClick={() => setSelectedId(dst.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-soft)]/70 px-3 py-1.5 text-[13px] font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)]"
                      >
                        <span style={{ color: project.accent.hex }}>→ 출력</span>
                        <span>{dst.label}</span>
                        {edge.label && (
                          <span className="font-mono-tech text-[12px] text-[var(--ink-muted)]">
                            ({edge.label})
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Implementation Files (3 cols) */}
            <div className="lg:col-span-3">
              <p className="mb-2.5 flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--ink-muted)]">
                <Code2 className="h-4 w-4" />
                <span>주요 구현 파일</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {activeNode.classes.map((cls) => (
                  <span
                    key={cls}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-soft)]/75 px-3 py-1 font-mono-tech text-[13px] font-medium text-[var(--ink-primary)]"
                  >
                    {cls}
                  </span>
                ))}
              </div>
            </div>

            {/* Policies (4 cols) */}
            <div className="lg:col-span-4">
              <p className="mb-2.5 text-[13.5px] font-bold text-[var(--ink-muted)]">
                적용된 보안 · 성능 정책
              </p>
              <ul className="space-y-2">
                {activeNode.policies.map((policy) => (
                  <li
                    key={policy}
                    className="flex items-start gap-2 text-[14.5px] leading-relaxed text-[var(--ink-primary)]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0"
                      style={{ color: project.accent.hex }}
                    />
                    <span>{policy}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
