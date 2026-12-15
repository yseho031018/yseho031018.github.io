export interface TelemetryMetric {
  value: string
  label: string
  detail: string
  projectSlug?: 'lost-quest' | 'codingedu' | 'my-music'
}

export interface EngineeringPillar {
  id: string
  index: string
  title: string
  subtitle: string
  summary: string
  proofPoints: string[]
  linkedProjectSlug: 'lost-quest' | 'codingedu' | 'my-music'
  linkedTab: 'architecture' | 'deep-dive' | 'api-schema'
  linkedDeepDiveId?: string
}

export interface DecisionLogItem {
  project: string
  projectSlug: 'lost-quest' | 'codingedu' | 'my-music'
  decision: string
  reason: string
  tradeoffAndNext: string
}

export interface QualityGate {
  layer: string
  target: string
  tools: string
}

export interface EvidenceIndexRow {
  project: string
  projectSlug: 'lost-quest' | 'codingedu' | 'my-music'
  category: string
  label: string
  detail: string
  url: string
}

export interface TechGroup {
  category: string
  description: string
  items: {
    name: string
    evidence: string
    projects: ('lost-quest' | 'codingedu' | 'my-music')[]
  }[]
}

export const PROFILE = {
  nameKo: '윤세호',
  nameEn: 'Seho Yun',
  monogram: '윤세호',
  role: 'Junior Backend Engineer',
  subRole: 'Java · Spring Boot · 정합성 · 보안 · 장애 격리',
  headlineLine1: '실패와 경합 속에서도',
  headlineLine2: '신뢰를 지키는 서버를 설계합니다.',
  intro:
    '기능을 먼저 구현하기보다 어떤 조건에서 실패해야 하는지와 데이터의 불변식을 먼저 정의합니다. 동시성 제어, 보안 검증, 외부 API 장애 격리를 코드와 자동화 테스트로 증명하는 Java·Spring Boot 백엔드 개발자 윤세호입니다.',
  location: 'Seoul, KR',
  githubHandle: 'yseho031018',
  githubUrl: 'https://github.com/yseho031018',
  pdfFileName: '윤세호_Backend_Portfolio_2026.pdf',
  pdfUrl: './윤세호_Backend_Portfolio_2026.pdf',
  // 실제 이메일을 입력하면 Contact 영역에 이메일 복사 버튼이 자동으로 활성화됩니다.
  email: '',
  blogUrl: '',
  linkedinUrl: '',
} as const

export const TELEMETRY_METRICS: TelemetryMetric[] = [
  {
    value: '3개 작품',
    label: '선정 백엔드 프로젝트',
    detail: '팀 프로젝트 2건 백엔드 주도 · 개인 멀티플랫폼 1건 100% 단독 구현',
  },
  {
    value: '55개 파일',
    label: '자동화 테스트 스위트',
    detail: 'LOST QUEST 50파일(362 @Test / 456건 실행) · CodingEdu 5파일(16 @Test)',
    projectSlug: 'lost-quest',
  },
  {
    value: '325+ 커밋',
    label: '검증된 Git 개발 이력',
    detail: 'LOST QUEST 193+ · CodingEdu 103+ · My Music 29 커밋',
  },
]

export const QUALITY_GATES: QualityGate[] = [
  {
    layer: 'Unit / Domain',
    target: '매칭 점수 규칙, HMAC QR 검증, 이미지 매직넘버·디코드, 캐시 TTL/쿨다운',
    tools: 'JUnit 5 · Clock 주입 · MockPoliceServer',
  },
  {
    layer: 'Concurrency',
    target: '동시 오답 10건(5회 한도), 동시 QR 8건(1회 성공), 동시 완료 6건(50 XP 1회), 숨김 글 경합',
    tools: 'ExecutorService · CountDownLatch · 비관적 행 잠금',
  },
  {
    layer: 'Security / API',
    target: 'DB 기준 역할 재조회(403), XXE 차단, CSRF 쿠키 강제 로드, HTTP 400/401/403/409/413 계약',
    tools: 'MockMvc · Spring Security Test',
  },
  {
    layer: 'Integration / CI',
    target: 'H2(MySQL 호환) 계약 테스트 + 선택적 실 MySQL 통합 테스트, Boot 4.1 CI 자동 빌드',
    tools: 'MySqlIntegrationIT · GitHub Actions · Dependabot',
  },
]

export const DECISION_LOG: DecisionLogItem[] = [
  {
    project: 'LOST QUEST',
    projectSlug: 'lost-quest',
    decision: '반환 상태 전이에 비관적 행 잠금(findLocked)',
    reason: '오답 5회 한도·1회용 QR·50 XP 멱등성처럼 동시 쓰기 정합성이 처리량보다 최우선',
    tradeoffAndNext: '고경합 시 lock wait 증가 가능 → 실 MySQL 환경 부하·잠금 대기시간 측정 예정',
  },
  {
    project: 'LOST QUEST',
    projectSlug: 'lost-quest',
    decision: 'DB에 QR 원문 대신 256-bit Nonce만 저장 + HMAC-SHA256 파생',
    reason: 'DB 읽기 권한이 노출되어도 유효 QR을 위조할 수 없게 하면서 새로고침 시 동일 QR 재표시 유지',
    tradeoffAndNext: '서버 비밀키(JWT_SECRET) 회전 시 진행 중 QR 무효화 → 키 버전 관리(v1/v2) 확장 가능',
  },
  {
    project: 'LOST QUEST',
    projectSlug: 'lost-quest',
    decision: '경찰청 API에 단일 JVM LRU(512) + Single-flight + 24h Stale 캐시',
    reason: '외부 API 7~9초 지연과 일일 쿼터 한도를 추가 인프라 비용 없이 즉시 격리',
    tradeoffAndNext: '멀티 인스턴스 확장 시 노드 간 캐시 불일치 → 트래픽 증가 시 Redis 분산 캐시 전환 필요',
  },
  {
    project: 'LOST QUEST',
    projectSlug: 'lost-quest',
    decision: 'ImageStorage 인터페이스 뒤 DatabaseImageStorage(MySQL 저장)',
    reason: '물품 등록 트랜잭션 롤백 시 사진도 원자적으로 롤백되고, 팀 환경 이전 시 이미지 누락 방지',
    tradeoffAndNext: '대용량 트래픽 시 DB I/O·백업 크기 증가 → 추상화 인터페이스로 S3/R2 교체 가능하도록 분리',
  },
  {
    project: 'CodingEdu',
    projectSlug: 'codingedu',
    decision: 'Spring Security 6에서 OncePerRequestFilter로 CSRF 토큰 선로드',
    reason: '지연 로드로 인해 첫 페이지 진입 직후 AJAX POST가 403 실패하는 사용자 이탈 버그 제거',
    tradeoffAndNext: '모든 GET 요청에서 CSRF 토큰 평가 비용 발생 → 쿠키 캐시 범위 점검 및 테스트로 회귀 방지',
  },
  {
    project: 'My Music',
    projectSlug: 'my-music',
    decision: 'RDBMS 없이 파일시스템 SSOT + 파일명 해시 고정 ID + 8088 제어 데몬',
    reason: '개인 홈서버 특성상 폴더에 MP3만 넣으면 즉시 동작하고 스마트폰에서 원격 Start/Stop 제어 가능',
    tradeoffAndNext: '파일명 변경 시 ID 변동·단일 LAN 보안 전제 → 다중 사용자 확장 시 DB + 인증 토큰 도입 필요',
  },
]

export const EVIDENCE_INDEX: EvidenceIndexRow[] = [
  {
    project: 'LOST QUEST',
    projectSlug: 'lost-quest',
    category: 'Security · HMAC QR',
    label: 'ReturnQrTokens.java',
    detail: '256-bit Nonce + 키 분리 파생 HMAC-SHA256 + MessageDigest.isEqual 상수 시간 비교',
    url: 'https://github.com/yseho031018/lost-quest/blob/main/backend/src/main/java/com/lostquest/service/ReturnQrTokens.java',
  },
  {
    project: 'LOST QUEST',
    projectSlug: 'lost-quest',
    category: 'Concurrency Test',
    label: 'ReturnConcurrencyTest.java',
    detail: '동시 오답 10건(5/5), 동시 QR 8건(1/7), 동시 완료 6건(50 XP 1회) 실 멀티스레드 검증',
    url: 'https://github.com/yseho031018/lost-quest/blob/main/backend/src/test/java/com/lostquest/controller/ReturnConcurrencyTest.java',
  },
  {
    project: 'LOST QUEST',
    projectSlug: 'lost-quest',
    category: 'Resilience · Cache',
    label: 'PoliceListCache.java & TrafficGuard',
    detail: 'LRU 512 + CompletableFuture Single-flight + 12h TTL / 24h Stale-While-Error',
    url: 'https://github.com/yseho031018/lost-quest/blob/main/backend/src/main/java/com/lostquest/service/PoliceListCache.java',
  },
  {
    project: 'LOST QUEST',
    projectSlug: 'lost-quest',
    category: 'Image Defense',
    label: 'ImageDecodeValidator.java',
    detail: '해상도 선검증 + 1MP Subsampling 디코드 + Semaphore(2) 동시 제한으로 Image Bomb 차단',
    url: 'https://github.com/yseho031018/lost-quest/blob/main/backend/src/main/java/com/lostquest/service/ImageDecodeValidator.java',
  },
  {
    project: 'CodingEdu',
    projectSlug: 'codingedu',
    category: 'Security · CSRF',
    label: 'SecurityConfig.java',
    detail: 'Spring Security 6 지연 CSRF 로드 해결 필터 + /admin/** RBAC + BCrypt 세션 관리',
    url: 'https://github.com/yseho031018/coding-edu/blob/main/src/main/java/com/codingedu/config/SecurityConfig.java',
  },
  {
    project: 'CodingEdu',
    projectSlug: 'codingedu',
    category: 'AI Fallback · ERD',
    label: 'GeminiAiService.java & DATABASE.md',
    detail: '연결 5s / 응답 12s 멀티모델 순차 폴백 + 16개 테이블 복합 UNIQUE 무결성 문서',
    url: 'https://github.com/yseho031018/coding-edu/blob/main/src/main/java/com/codingedu/service/GeminiAiService.java',
  },
  {
    project: 'My Music',
    projectSlug: 'my-music',
    category: 'Streaming · Cache',
    label: 'MusicService.java',
    detail: '파일명 해시 영구 ID + ConcurrentHashMap/JSON 캐시 + 4단계 앨범 커버 폴백',
    url: 'https://github.com/yseho031018/my-music/blob/main/src/main/java/com/mymusic/music_server/service/MusicService.java',
  },
  {
    project: 'My Music',
    projectSlug: 'my-music',
    category: 'Daemon · Lifecycle',
    label: 'tools/ServerManager.java',
    detail: 'Windows 트레이 GUI / Headless 듀얼 모드 + 8088 원격 제어 서버 + JVM ShutdownHook',
    url: 'https://github.com/yseho031018/my-music/blob/main/tools/ServerManager.java',
  },
]

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: 'resilience',
    index: '01',
    title: '외부 장애를 격리하는 복원력',
    subtitle: '느린 외부 API와 LLM 오류가 핵심 서비스로 번지지 않도록',
    summary:
      '경찰청 공공데이터(7~9초 지연)와 Gemini LLM, 가정용 네트워크처럼 통제할 수 없는 외부 의존성을 도메인 핵심 경로와 분리했습니다. 호출량 제한, Single-flight 캐시, Stale 폴백으로 가용성을 확보했습니다.',
    proofPoints: [
      'PoliceApiTrafficGuard + PoliceListCache: 분당 60/일 5,000 제한 · 12h 캐시 · 24h Stale 유지',
      'GeminiAiService: 연결 5s / 응답 12s 타임아웃 + 다중 모델 순차 폴백',
      'My Music: 8088 원격 제어 데몬 + Android 멀티 IP 자동 페일오버',
    ],
    linkedProjectSlug: 'lost-quest',
    linkedTab: 'deep-dive',
    linkedDeepDiveId: 'lq-traffic-cache',
  },
  {
    id: 'security',
    index: '02',
    title: 'DB 유출까지 가정한 방어적 보안',
    subtitle: '정상 흐름이 아닌 위조·변조·악성 입력 시나리오부터 설계',
    summary:
      'DB 읽기 권한 탈취 시에도 위조할 수 없는 무저장 HMAC-SHA256 QR, JWT 클레임이 아닌 DB 재조회 기반 권한 검사, 매직넘버+실제 디코드 이미지 검증, Spring Security 6 CSRF 강제 로드를 구현했습니다.',
    proofPoints: [
      'ReturnQrTokens: 256-bit Nonce + 분리 파생 HMAC-SHA256 + 상수 시간 비교',
      'ImageDecodeValidator: 해상도 선검증 · 1MP Subsampling · Semaphore(2) 동시 제한',
      'SecurityConfig: OncePerRequestFilter 기반 CSRF 쿠키 선로드 및 RBAC 보호',
    ],
    linkedProjectSlug: 'lost-quest',
    linkedTab: 'deep-dive',
    linkedDeepDiveId: 'lq-hmac-lock',
  },
  {
    id: 'concurrency',
    index: '03',
    title: 'Java if문이 아닌 데이터 경계 정합성',
    subtitle: '동시 요청·중복 클릭에서도 불변식이 깨지지 않도록 DB 수준 보장',
    summary:
      '애플리케이션 분기문만으로는 경쟁 조건을 막을 수 없습니다. 비관적 행 잠금(findLocked), 복합 UNIQUE 제약, 트랜잭션 원자 롤백으로 동시 요청 환경의 불변식을 보장했습니다.',
    proofPoints: [
      'ReturnConcurrencyTest: 동시 오답 10건(5/5), 동시 QR 8건(1/7), 동시 완료 6건(50 XP 1회)',
      'CodingEdu ERD: 복합 UNIQUE(user_id, lang, lesson_idx) · UNIQUE(user_id, challenge_id)',
      'DatabaseImageStorage: 물품 등록과 이미지 저장을 단일 트랜잭션 경계로 원자화',
    ],
    linkedProjectSlug: 'lost-quest',
    linkedTab: 'deep-dive',
    linkedDeepDiveId: 'lq-hmac-lock',
  },
  {
    id: 'verifiable',
    index: '04',
    title: '재현 가능한 테스트와 표준 패키징',
    subtitle: '“잘 동작한다”는 주장 대신 열어볼 수 있는 코드와 테스트로 증명',
    summary:
      '55개 테스트 파일(LOST QUEST 50파일 · CodingEdu 5파일)로 실패 시나리오를 자동화하고, Spring Boot 4.1 마이그레이션, Cloudflare HTTPS 실기기 시연, Windows NSIS 인스톨러까지 완결했습니다.',
    proofPoints: [
      'LOST QUEST: 50개 백엔드 테스트 파일(362 @Test / 456건 실행) + MySQL 통합 검증',
      'CodingEdu: Spring Boot 3.4 → 4.1.1 업그레이드 · GitHub Actions CI · TiDB validate',
      'My Music: JVM ShutdownHook 안전 종료 + Electron NSIS 원클릭 설치 파일 빌드',
    ],
    linkedProjectSlug: 'codingedu',
    linkedTab: 'deep-dive',
    linkedDeepDiveId: 'ce-boot4-migration',
  },
]

export const TECH_MATRIX: TechGroup[] = [
  {
    category: '백엔드 코어',
    description: '도메인 모델링, REST API 설계, 프레임워크 운영 및 업그레이드',
    items: [
      {
        name: 'Java 21 / 25',
        evidence: 'Record DTO, HttpClient, Semaphore 동시성 제어, JVM ShutdownHook 프로세스 정리',
        projects: ['lost-quest', 'codingedu', 'my-music'],
      },
      {
        name: 'Spring Boot 3.5 / 4.1',
        evidence: '계층 분리 아키텍처, 프로파일별 설정 분리, Boot 3.4 → 4.1.1 업그레이드 및 Jackson 3 전환',
        projects: ['lost-quest', 'codingedu', 'my-music'],
      },
      {
        name: 'Spring Data JPA',
        evidence: 'OSIV 비활성화 + 읽기 전용 트랜잭션, 지연 로딩 DTO 변환, 비관적 행 잠금(findLocked)',
        projects: ['lost-quest', 'codingedu'],
      },
      {
        name: 'REST API & 스트리밍',
        evidence: 'Multipart 이미지 검증 업로드, UrlResource MP3 스트리밍, 표준화된 JSON 오류 계약',
        projects: ['lost-quest', 'my-music'],
      },
    ],
  },
  {
    category: '보안 & 데이터베이스',
    description: '인증·인가, 암호화 토큰, 방어적 입력 검증, 관계형 스키마 설계',
    items: [
      {
        name: 'Spring Security & JWT',
        evidence: 'Stateless JWT + DB 역할 재조회, 세션/Remember-Me, CSRF 쿠키 강제 로드 필터',
        projects: ['lost-quest', 'codingedu'],
      },
      {
        name: 'OAuth 2.0 (Google / Kakao)',
        evidence: 'Google ID Token 검증·기존 이메일 계정 연동, Kakao 인가 코드 중복 교환 방지',
        projects: ['lost-quest'],
      },
      {
        name: 'HMAC-SHA256 & 입력 검증',
        evidence: '무저장 1회용 QR 토큰, 상수 시간 비교, 매직넘버+ImageIO 디코드 검증, XXE 방어',
        projects: ['lost-quest'],
      },
      {
        name: 'MySQL 8 / TiDB / SQLite',
        evidence: '16+ 테이블 정규화, 복합 UNIQUE 무결성, ddl-auto=validate, 모바일 SQLite 오프라인 동기화',
        projects: ['lost-quest', 'codingedu', 'my-music'],
      },
    ],
  },
  {
    category: '안정성 & 테스트',
    description: '캐싱, 호출량 통제, 자동화 테스트, 패키징 및 배포 자동화',
    items: [
      {
        name: 'JUnit 5 & MockMvc',
        evidence: '55개 테스트 파일 — 동시성(CountDownLatch)·QR 보안·캐시·XXE·경합 조건 회귀 검증',
        projects: ['lost-quest', 'codingedu'],
      },
      {
        name: '커스텀 캐시 & 트래픽 가드',
        evidence: 'LRU + CompletableFuture Single-flight 캐시, AutoCloseable Lease 기반 외부 API 호출 제한',
        projects: ['lost-quest', 'my-music'],
      },
      {
        name: '외부 API & AI 연동',
        evidence: '경찰청 공공데이터 XML 파싱, Gemini API 멀티모델 폴백, 브라우저 로컬 AI(Transformers.js)',
        projects: ['lost-quest', 'codingedu'],
      },
      {
        name: 'Cloudflare Tunnel & CI',
        evidence: '멀티 엔드포인트 HTTPS 터널 실기기 시연, GitHub Actions CI, Dependabot 자동 검증',
        projects: ['lost-quest', 'codingedu'],
      },
    ],
  },
  {
    category: '클라이언트 & 멀티플랫폼',
    description: '백엔드 설계를 실제 사용자 경험으로 연결하는 프론트·네이티브 역량',
    items: [
      {
        name: 'React 19 & TypeScript',
        evidence: 'PC·모바일 웹 클라이언트, IndexedDB 오프라인 폴백, 카메라 QR 스캔 호환 처리',
        projects: ['lost-quest'],
      },
      {
        name: 'Thymeleaf & Tailwind CSS',
        evidence: 'SSR 기반 LMS 화면 100+ 템플릿, 모바일 앱 스타일 레이아웃 및 정적 체험 데모',
        projects: ['codingedu'],
      },
      {
        name: 'Android Native (Java)',
        evidence: '턴테이블 CustomView, PCM 오디오 파동, LRCLIB 싱크 가사, 영·일 한글 발음 변환',
        projects: ['my-music'],
      },
      {
        name: 'Electron 35 & Java 데몬',
        evidence: 'Windows 데스크톱 플레이어(NSIS 설치 파일) 및 Swing/Headless 원격 제어 서버 매니저',
        projects: ['my-music'],
      },
    ],
  },
]
