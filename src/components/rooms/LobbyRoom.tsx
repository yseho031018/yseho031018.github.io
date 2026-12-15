import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { PROFILE } from '../../data/profile'
import { PROJECTS, type ProjectSlug } from '../../data/projects'
import { EXHIBITION_ROOMS, type RoomId } from '../../data/rooms'
import { ExhibitionPrint } from '../ExhibitionPrint'

interface LobbyRoomProps {
  onEnterExhibition: () => void
  onGoToRoom: (id: RoomId) => void
}

const labels: Record<ProjectSlug, [string, string]> = {
  'lost-quest': ['분실물 검색과 안전한 반환', '백엔드 리드 · 보안'],
  codingedu: ['코딩 학습 플랫폼', '백엔드 리드 · 마이그레이션'],
  'my-music': ['개인 음원 스트리밍', '1인 개발 · 서버와 앱'],
}

export function LobbyRoom({ onEnterExhibition, onGoToRoom }: LobbyRoomProps) {
  return (
    <div className="exhibit lobby">
      <div className="artist">
        <p className="edition">Backend Developer</p>
        <h1 lang="en">Seho <em>Yun</em></h1>
        <p className="signature">백엔드 개발자 {PROFILE.nameKo}</p>
        <p className="introduction">
          Java와 Spring Boot로 서비스를 만듭니다.<br />
          동시 요청·보안·외부 장애 속에서도 데이터가 깨지지 않는 서버를 설계하고, 코드와 테스트로 직접 증명하는 개발자입니다.
        </p>
        <div className="entry-links">
          <button onClick={onEnterExhibition}>전시 관람하기 <ArrowRight /></button>
          <button onClick={() => onGoToRoom('study')}>개발자 소개 <ArrowUpRight /></button>
        </div>
      </div>
      <section aria-label="주요 프로젝트" className="collection">
        <div className="collection-heading"><h2>Selected Works</h2><span>2026</span></div>
        <div className="print-wall">
          {PROJECTS.map((project, index) => {
            const room = EXHIBITION_ROOMS.find(r => r.projectSlug === project.slug)!
            const [subject, role] = labels[project.slug]
            return (
              <motion.button key={project.slug} onClick={() => onGoToRoom(project.slug)}
                aria-label={project.title + " · " + subject + " · " + role}
                className="print-link" initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: .4, delay: .06 * index, ease: 'easeOut' }}>
                <span className="print-frame"><ExhibitionPrint slug={project.slug} /></span>
                <span className="plaque">
                  <span className="work-number">{room.number}</span>
                  <strong>{project.title}</strong>
                  <ArrowUpRight size={17} />
                  <span className="work-subject">{subject}</span>
                  <span className="work-role">{role}</span>
                </span>
              </motion.button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
