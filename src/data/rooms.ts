import type { ProjectSlug } from './projects'

export type RoomId =
  | 'lobby'
  | 'lost-quest'
  | 'codingedu'
  | 'my-music'
  | 'study'
  | 'epilogue'

export interface ExhibitionRoom {
  id: RoomId
  number: string
  hallLabel: string
  shortTitle: string
  title: string
  subtitle: string
  projectSlug?: ProjectSlug
  theme: {
    lightBg: string
    lightSurfaceSoft: string
    lightBorder: string
    darkBg: string
    darkSurfaceSoft: string
    darkBorder: string
    accentHex: string
    accentTextLight: string
    accentTextDark: string
  }
}

export const EXHIBITION_ROOMS: ExhibitionRoom[] = [
  {
    id: 'lobby',
    number: '00',
    hallLabel: '전시 입구',
    shortTitle: '입구',
    title: '프롤로그 · Lobby',
    subtitle: '보이지 않는 구조, 선명한 경험',
    theme: {
      lightBg: '#f4f1ea',
      lightSurfaceSoft: '#eae6dc',
      lightBorder: '#d3cfc4',
      darkBg: '#1b1b19',
      darkSurfaceSoft: '#292925',
      darkBorder: '#45453e',
      accentHex: '#953419',
      accentTextLight: '#953419',
      accentTextDark: '#ffac86',
    },
  },
  {
    id: 'study',
    number: '01',
    hallLabel: '제1전시실',
    shortTitle: '개발자 소개',
    title: '개발자 윤세호 · 설계 기록실',
    subtitle: '개발 철학, 일하는 방식, 설계 판단 기록과 GitHub 코드 아카이브',
    theme: {
      lightBg: '#f4f1ea',
      lightSurfaceSoft: '#eae6dc',
      lightBorder: '#d3cfc4',
      darkBg: '#1b1b19',
      darkSurfaceSoft: '#292925',
      darkBorder: '#45453e',
      accentHex: '#783921',
      accentTextLight: '#783921',
      accentTextDark: '#f2b490',
    },
  },
  {
    id: 'lost-quest',
    number: '02',
    hallLabel: '제2전시실',
    shortTitle: 'LOST QUEST',
    title: 'LOST QUEST',
    subtitle: '통합 분실물 매칭 · 보안 반환 플랫폼',
    projectSlug: 'lost-quest',
    theme: {
      lightBg: '#f4f1ea',
      lightSurfaceSoft: '#eae6dc',
      lightBorder: '#d3cfc4',
      darkBg: '#1b1b19',
      darkSurfaceSoft: '#292925',
      darkBorder: '#45453e',
      accentHex: '#104d46',
      accentTextLight: '#104d46',
      accentTextDark: '#89d1c1',
    },
  },
  {
    id: 'codingedu',
    number: '03',
    hallLabel: '제3전시실',
    shortTitle: 'CodingEdu',
    title: 'CodingEdu',
    subtitle: 'Spring Boot 4 기반 풀스택 코딩 학습 플랫폼',
    projectSlug: 'codingedu',
    theme: {
      lightBg: '#f4f1ea',
      lightSurfaceSoft: '#eae6dc',
      lightBorder: '#d3cfc4',
      darkBg: '#1b1b19',
      darkSurfaceSoft: '#292925',
      darkBorder: '#45453e',
      accentHex: '#213e82',
      accentTextLight: '#213e82',
      accentTextDark: '#abbaef',
    },
  },
  {
    id: 'my-music',
    number: '04',
    hallLabel: '제4전시실',
    shortTitle: 'My Music',
    title: 'My Music',
    subtitle: '개인 음원 스트리밍 서버 & 3-플랫폼 생태계',
    projectSlug: 'my-music',
    theme: {
      lightBg: '#f4f1ea',
      lightSurfaceSoft: '#eae6dc',
      lightBorder: '#d3cfc4',
      darkBg: '#1b1b19',
      darkSurfaceSoft: '#292925',
      darkBorder: '#45453e',
      accentHex: '#a63519',
      accentTextLight: '#a63519',
      accentTextDark: '#ffab82',
    },
  },
  {
    id: 'epilogue',
    number: '05',
    hallLabel: '출구',
    shortTitle: '에필로그',
    title: '에필로그 · 연락처',
    subtitle: 'GitHub 저장소 및 협업 안내',
    theme: {
      lightBg: '#f4f1ea',
      lightSurfaceSoft: '#eae6dc',
      lightBorder: '#d3cfc4',
      darkBg: '#1b1b19',
      darkSurfaceSoft: '#292925',
      darkBorder: '#45453e',
      accentHex: '#85351e',
      accentTextLight: '#85351e',
      accentTextDark: '#ffac86',
    },
  },
]

export function getRoomIndex(id: RoomId): number {
  const idx = EXHIBITION_ROOMS.findIndex((r) => r.id === id)
  return idx === -1 ? 0 : idx
}
