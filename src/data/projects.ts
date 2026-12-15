export type ProjectSlug = 'lost-quest' | 'codingedu' | 'my-music'

export interface ArchitectureNode {
  id: string
  label: string
  sublabel: string
  layer: 'client' | 'edge' | 'core' | 'data' | 'external'
  x: number
  y: number
  classes: string[]
  summary: string
  policies: string[]
}

export interface ArchitectureEdge {
  from: string
  to: string
  label?: string
  dashed?: boolean
}

export interface DeepDiveItem {
  id: string
  tag: string
  title: string
  problem: string
  decision: string
  verification: string
  codeFile: string
  codeSnippet: string
}

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  path: string
  auth: string
  summary: string
  contract: string
}

export interface SchemaEntity {
  name: string
  role: string
  constraints: string[]
}

export interface ProjectScreenshot {
  src: string
  title: string
  caption: string
  aspect?: 'wide' | 'tall'
  /** Vertical focal position for the cropped exhibition preview. */
  previewY?: number
}

export interface HeroHotspot {
  id: string
  x: number // percentage 0..100
  y: number // percentage 0..100
  badge: string
  title: string
  detail: string
  targetTab: 'architecture' | 'deep-dive' | 'api-schema' | 'preview'
}

export interface DomainInvariant {
  label: string
  rule: string
  detail: string
}

export interface ErrorContractRow {
  code: string
  situation: string
  clientAction: string
}

export interface EvidenceLink {
  label: string
  kind: 'code' | 'test' | 'doc'
  url: string
}

export interface ProjectCaseStudy {
  slug: ProjectSlug
  index: '01' | '02' | '03' | '04'
  title: string
  subtitle: string
  tagline: string
  engineeringQuestion: string
  ownershipSummary: string
  scopeNote: string
  uxChallenge: string
  systemSolution: string
  category: string
  period: string
  teamInfo: string
  role: string
  accent: {
    hex: string
    deepHex: string
    rgb: string
    softBg: string
    border: string
    text: string
    badge: string
  }
  githubUrl: string
  demoUrl?: string
  demoLabel?: string
  coverImage?: string
  coverFocal?: string
  heroHotspots: HeroHotspot[]
  summary: string
  metrics: { value: string; label: string }[]
  invariants: DomainInvariant[]
  errorContracts: ErrorContractRow[]
  evidenceLinks: EvidenceLink[]
  highlights: string[]
  stack: string[]
  architectureSummary: string
  architectureNodes: ArchitectureNode[]
  architectureEdges: ArchitectureEdge[]
  deepDives: DeepDiveItem[]
  endpoints: ApiEndpoint[]
  schema: SchemaEntity[]
  screenshots: ProjectScreenshot[]
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'lost-quest',
    index: '02',
    title: 'LOST QUEST',
    subtitle: '통합 분실물 매칭 · 보안 반환 플랫폼',
    tagline: '경찰청과 민간 게시판을 함께 검색하고 QR로 분실물을 돌려받습니다.',
    engineeringQuestion: '두 사람이 같은 물건을 동시에 요청하면 어떻게 될까요?',
    ownershipSummary:
      '반환 상태 머신·행 잠금·무저장 HMAC QR, 경찰청 트래픽 가드·Single-flight 캐시, 이미지 디코드 검증, 50개 백엔드 테스트 스위트 및 Cloudflare 실기기 패키징 주도',
    scopeNote:
      '브라우저 로컬 AI 모델 실행과 Python 실험용 AI 모듈은 별도 경계로 분리 운영했으며, AWS 상시 클라우드 배포는 범위 밖입니다.',
    uxChallenge:
      '민간 게시판과 경찰청 사이트가 따로 분리되어 있고, 경찰청 서버가 느려지면 화면이 멈추며, 주인 확인 과정도 불안했습니다.',
    systemSolution:
      '반환 요청이 들어오면 해당 물건의 DB 행을 잠가 중복 접수를 막았습니다. 물건의 특징을 확인한 뒤 30분 동안 한 번만 쓸 수 있는 QR을 발급합니다.',
    category: '팀 프로젝트 · 대표작',
    period: '2026.09 — 2026.12',
    teamInfo: '팀 프로젝트 · 백엔드 및 패키징 주도 (193+ 커밋)',
    role: '백엔드 리드 · 보안 · 패키징',
    accent: {
      hex: '#0D9488',
      deepHex: '#0F766E',
      rgb: '13, 148, 136',
      softBg: 'rgba(13, 148, 136, 0.10)',
      border: 'rgba(13, 148, 136, 0.28)',
      text: '#0F766E',
      badge: 'bg-teal-600/10 text-teal-800 border-teal-600/20 dark:bg-teal-400/12 dark:text-teal-300 dark:border-teal-400/25',
    },
    githubUrl: 'https://github.com/yseho031018/lost-quest',
    coverImage: './assets/projects/lost-quest/home.png',
    coverFocal: 'object-top',
    heroHotspots: [
      {
        id: 'lq-pin-search',
        x: 26,
        y: 53,
        badge: '01',
        title: '경찰청 장애 격리 · 이중 캐시 탐색',
        detail: '경찰청 API(7~9초 지연)에 12시간 Single-flight 캐시와 24시간 Stale 폴백을 적용해 자체 탐색이 절대 멈추지 않습니다.',
        targetTab: 'deep-dive',
      },
      {
        id: 'lq-pin-ai',
        x: 68,
        y: 44,
        badge: '02',
        title: '외부 전송 0건 · 브라우저 로컬 AI 비교',
        detail: '사용자 사진을 외부 서버로 보내지 않고 기기 내부에서 외형·색상 유사도를 분석해 프라이버시와 체감 속도를 모두 챙겼습니다.',
        targetTab: 'architecture',
      },
      {
        id: 'lq-pin-return',
        x: 86,
        y: 11,
        badge: '03',
        title: '디코드 검증 업로드 · HMAC 1회용 QR 반환',
        detail: '업로드 시 매직넘버와 실제 디코드를 검증하고, 반환 단계는 DB 행 잠금과 30분 1회용 HMAC-SHA256 QR로 위조를 막습니다.',
        targetTab: 'deep-dive',
      },
    ],
    summary:
      '민간 분실물 게시판과 경찰청 공공데이터(LOST112)를 한 화면에서 통합 탐색·매칭하고, 비공개 특징 확인 · HMAC-SHA256 1회용 QR · 관리자 최종 승인을 거쳐 안전하게 반환을 확정하는 풀스택 플랫폼입니다. 456개의 백엔드 자동화 테스트로 보안·동시성·외부 API 장애 격리를 검증했습니다.',
    metrics: [
      { value: '50파일', label: '362 @Test (456건)' },
      { value: '193+', label: '본인 주도 커밋' },
      { value: '0건', label: '외부 사진 전송' },
      { value: '180+', label: 'Java Classes' },
    ],
    invariants: [
      {
        label: 'ATTEMPTS ≤ 5',
        rule: '비공개 특징 오답 5회 초과 즉시 잠금',
        detail: '실패 횟수는 요청 롤백과 분리해 DB에 커밋하고 행 잠금으로 동시 우회 차단',
      },
      {
        label: 'ONE-TIME QR',
        rule: 'DB 원문 미저장 · 30분 1회용 HMAC QR',
        detail: '256-bit Nonce만 보관하고 서버 파생 키로 상수 시간 비교, 사용·재발급 즉시 무효',
      },
      {
        label: 'IDEMPOTENT XP',
        rule: '반환 완료 재호출에도 50 XP 단 1회 지급',
        detail: 'uk_experience_user_event 유니크 제약과 단일 트랜잭션으로 물품 상태·보상 일관성 유지',
      },
    ],
    errorContracts: [
      {
        code: '400 INVALID_IMAGE',
        situation: '매직넘버 불일치, 잘린 JPEG, 해상도(16,384px/50MP) 초과',
        clientAction: '업로드 거부 안내 및 정상 이미지 재선택 유도',
      },
      {
        code: '401 / 403 FORBIDDEN',
        situation: 'JWT 만료 또는 DB 재조회 시 ADMIN/작성자 권한 불일치',
        clientAction: '401 로그인 유도 · 403 접근 차단(토큰 클레임 미신뢰)',
      },
      {
        code: '409 CONFLICT',
        situation: '오답 5회 초과, 만료·사용 완료 QR, 진행 중 물품 수정/삭제 시도',
        clientAction: '최신 상태 새로고침 및 반려 후 재요청 안내',
      },
      {
        code: '503 EXTERNAL_ISOLATED',
        situation: '경찰청 API 키 미설정·타임아웃·Lease 쿼터 초과',
        clientAction: '24h Stale 캐시 또는 IndexedDB 폴백 유지(자체 탐색 정상 동작)',
      },
    ],
    evidenceLinks: [
      {
        label: 'ReturnQrTokens.java (무저장 HMAC QR)',
        kind: 'code',
        url: 'https://github.com/yseho031018/lost-quest/blob/main/backend/src/main/java/com/lostquest/service/ReturnQrTokens.java',
      },
      {
        label: 'ReturnConcurrencyTest.java (동시성 실증)',
        kind: 'test',
        url: 'https://github.com/yseho031018/lost-quest/blob/main/backend/src/test/java/com/lostquest/controller/ReturnConcurrencyTest.java',
      },
      {
        label: 'PoliceListCache.java (Single-flight · Stale)',
        kind: 'code',
        url: 'https://github.com/yseho031018/lost-quest/blob/main/backend/src/main/java/com/lostquest/service/PoliceListCache.java',
      },
      {
        label: 'ImageDecodeValidator.java (Image Bomb 방어)',
        kind: 'code',
        url: 'https://github.com/yseho031018/lost-quest/blob/main/backend/src/main/java/com/lostquest/service/ImageDecodeValidator.java',
      },
    ],
    highlights: [
      'DB에 원문 토큰을 저장하지 않는 HMAC-SHA256 QR 발급 + DB 행 잠금(findLocked) 기반 오답 5회·1회용 QR·50 XP 중복 방지 동시성 제어',
      '경찰청 API 아웃바운드 트래픽 가드(Lease 패턴) + LRU 12h Single-flight 캐시 + 24h Stale-While-Error + XXE 차단 XML 파서',
      '매직넘버 · ImageIO/WebP 실제 디코드 · Semaphore(2) 동시 제한으로 Image Bomb을 차단하고 DB 트랜잭션과 사진 저장을 원자화',
    ],
    stack: [
      'Java 21',
      'Spring Boot 3.5',
      'Spring Security',
      'JWT',
      'Google/Kakao OAuth2',
      'JPA',
      'MySQL 8',
      'JUnit 5',
      'React 19',
      'TypeScript',
      'Cloudflare Tunnel',
    ],
    architectureSummary:
      'Controller → Service(ReadOnly 기본, OSIV 비활성화) → Repository 계층을 엄격히 분리하고, 외부 경찰청 API와 로컬 브라우저 AI를 핵심 트랜잭션과 격리해 장애 전파를 막았습니다.',
    architectureNodes: [
      {
        id: 'clients',
        label: 'PC & Mobile Web',
        sublabel: 'React 19 · Local AI · IndexedDB',
        layer: 'client',
        x: 140,
        y: 82,
        classes: ['frontend/', 'frontend-mobile/', 'apiClient.ts'],
        summary:
          'PC 웹과 모바일 웹이 공통 REST API를 소비하며, 브라우저 내부 ONNX/Transformers 모델로 사진 유사도를 분석해 외부 서버로 사진을 전송하지 않습니다.',
        policies: [
          '오프라인/장애 시 IndexedDB 읽기 전용 캐시 폴백',
          '스마트폰 카메라 QR 스캔 Canvas 호환 레이어',
          'Cloudflare HTTPS 터널 3개 엔드포인트 실기기 시연',
        ],
      },
      {
        id: 'security',
        label: 'Security & Auth',
        sublabel: 'JWT · OAuth2 · Request Guard',
        layer: 'edge',
        x: 520,
        y: 82,
        classes: [
          'SecurityConfig.java',
          'JwtTokenProvider.java',
          'GoogleIdTokenVerifier.java',
          'KakaoAuthCodeExchanger.java',
          'CommunityRequestSizeFilter.java',
        ],
        summary:
          'Stateless JWT 인증과 Google ID Token · Kakao OAuth2 소셜 로그인을 처리하며, 역할 권한은 토큰이 아닌 DB 사용자 조회로 최종 확인합니다.',
        policies: [
          'JWT_SECRET 32바이트 미만 시 부팅 단계 즉시 Fail-Fast',
          'BCrypt 72바이트 상한 검증(BcryptPasswordLimit)',
          '요청 크기 제한 필터 및 CORS Origin 화이트리스트 검증',
        ],
      },
      {
        id: 'return-core',
        label: 'Return & Matching Core',
        sublabel: 'Row Lock · HMAC QR · 100pt',
        layer: 'core',
        x: 520,
        y: 222,
        classes: [
          'ReturnService.java',
          'ReturnQrTokens.java',
          'MatchingEngine.java',
          'MatchNotificationService.java',
          'ImageDecodeValidator.java',
        ],
        summary:
          '반환 상태 머신, 100점 규칙 매칭 엔진, 다단계 이미지 검증을 담당합니다. 모든 상태 전이는 DB 비관적 락과 트랜잭션 경계 안에서 실행됩니다.',
        policies: [
          'findLocked() 행 잠금으로 동시 오답/중복 XP 지급 차단',
          'HMAC-SHA256 무저장 QR + 30분 만료 + 1회 사용 즉시 무효',
          'Semaphore(2) + Subsampling 1MP 제한 이미지 디코드 검증',
        ],
      },
      {
        id: 'police-guard',
        label: 'Police API Guard & Cache',
        sublabel: 'Lease · Single-Flight · XXE',
        layer: 'core',
        x: 900,
        y: 82,
        classes: [
          'PoliceApiTrafficGuard.java',
          'PoliceListCache.java',
          'PoliceApiClient.java',
          'PoliceXmlParser.java',
        ],
        summary:
          '느리고 불안정한 경찰청 공공데이터 API(평균 7~9초)를 보호하기 위해 아웃바운드 쿼터 통제와 동시 요청 병합 캐시를 직접 설계했습니다.',
        policies: [
          'AutoCloseable Lease: 분당 60 / 일 5,000 / 동시 4건 통제',
          'LRU 512 + CompletableFuture Single-flight 요청 병합',
          '12h TTL + 장애 시 최대 24h Stale 응답 유지 및 XXE 차단',
        ],
      },
      {
        id: 'mysql',
        label: 'MySQL 8 Database',
        sublabel: 'Items · Returns · Images · XP',
        layer: 'data',
        x: 520,
        y: 362,
        classes: [
          'DatabaseImageStorage.java',
          'ReturnRequestRepository.java',
          'ExperienceEventRepository.java',
        ],
        summary:
          '회원·분실물·습득물·반환·알림·경험치·이미지 바이너리를 단일 트랜잭션 경계로 저장합니다. ImageStorage 추상화로 향후 오브젝트 스토리지 교체에 대비했습니다.',
        policies: [
          'OSIV 비활성화 + 모든 Entity는 Service 내부에서 DTO 변환',
          'uk_experience_user_event 유니크 키로 XP 1회 지급 보장',
          'UTC 저장 / KST 표시 일관화 및 Soft Delete(CLOSED) 이력 보존',
        ],
      },
      {
        id: 'external',
        label: 'External APIs',
        sublabel: 'LOST112 OpenAPI · OAuth2',
        layer: 'external',
        x: 900,
        y: 262,
        classes: ['apis.data.go.kr/1320000', 'Google / Kakao OAuth'],
        summary:
          '경찰청 분실물·습득물·공통코드 API 및 소셜 인증 공급자. 장애 발생 시 서비스 전체가 아닌 외부 탭에만 국소화되도록 격리했습니다.',
        policies: [
          'Connect 5s / Read 20s 타임아웃 및 키별 503 격리',
          '인증키/시크릿은 환경변수·로컬 YAML로 Git 저장소 완전 분리',
        ],
      },
    ],
    architectureEdges: [
      { from: 'clients', to: 'security', label: 'HTTPS · JWT' },
      { from: 'security', to: 'return-core', label: 'DB Role Check' },
      { from: 'return-core', to: 'mysql', label: 'Row Lock · Tx' },
      { from: 'return-core', to: 'police-guard', label: 'Unified Match' },
      { from: 'police-guard', to: 'external', label: 'Lease + Cache', dashed: true },
    ],
    deepDives: [
      {
        id: 'lq-hmac-lock',
        tag: 'Security · Concurrency',
        title: '일회용 QR과 행 잠금으로 중복 반환 방지',
        problem: 'QR 원문이 유출되면 복제할 수 있고, 동시 요청으로 보상이 중복 지급될 수 있었습니다.',
        decision: 'DB에는 난수만 저장하고 HMAC으로 QR을 검증했습니다. 행 잠금으로 반환 요청을 하나씩 처리했습니다.',
        verification: '오답은 5회로 제한되고, 같은 QR을 다시 써도 50 XP는 한 번만 지급됐습니다.',
        codeFile: 'backend/src/main/java/com/lostquest/service/ReturnQrTokens.java',
        codeSnippet: `public class ReturnQrTokens {
    private static final String KEY_LABEL = "lostquest:return-qr:v1";
    private final SecretKeySpec key;
    private final SecureRandom random = new SecureRandom();

    public ReturnQrTokens(JwtProperties jwtProperties) {
        // JWT 서명 키에서 고정 라벨로 QR 전용 HMAC 키를 분리 파생
        byte[] root = jwtProperties.secret().getBytes(StandardCharsets.UTF_8);
        this.key = new SecretKeySpec(hmac(new SecretKeySpec(root, "HmacSHA256"), KEY_LABEL), "HmacSHA256");
    }

    public String token(Long returnId, String nonce) {
        return BASE64URL.encodeToString(hmac(key, "v1:" + returnId + ":" + nonce));
    }

    /** 타이밍 공격을 막기 위한 상수 시간 비교 */
    public boolean matches(Long returnId, String nonce, String presented) {
        if (returnId == null || nonce == null || presented == null) return false;
        return MessageDigest.isEqual(
            token(returnId, nonce).getBytes(StandardCharsets.UTF_8),
            presented.getBytes(StandardCharsets.UTF_8)
        );
    }
}`,
      },
      {
        id: 'lq-traffic-cache',
        tag: 'Resilience · Caching',
        title: '경찰청 API 중복 호출 줄이기',
        problem: '경찰청 API 조회에 7~9초가 걸려 새로고침이 몰리면 호출 한도를 넘길 수 있었습니다.',
        decision: '같은 검색 요청은 한 번만 보내고, 장애 시 최대 24시간 전의 저장 결과를 보여줬습니다.',
        verification: '모의 서버로 중복 호출이 합쳐지는지, 장애 시 이전 결과가 표시되는지 확인했습니다.',
        codeFile: 'backend/src/main/java/com/lostquest/service/PoliceListCache.java',
        codeSnippet: `// 동일 조건의 동시 요청을 CompletableFuture Single-Flight로 1회로 병합
if (entry.flight != null) {
    flight = entry.flight; // 이미 진행 중인 업스트림 호출에 합류
} else {
    boolean cooling = entry.attemptedAt != null && now.isBefore(entry.attemptedAt.plus(COOLDOWN));
    if (entry.data != null && ((!refresh && now.isBefore(entry.fetchedAt.plus(TTL)))
            || (cooling && now.isBefore(entry.fetchedAt.plus(MAX_STALE))))) {
        return view(entry, true);
    }
    entry.attemptedAt = now;
    entry.flight = new CompletableFuture<>();
    flight = entry.flight;
    owner = true;
}
// 업스트림 장애 시 24시간 내 기존 데이터가 있다면 Stale-While-Error로 서비스 유지
if (ex instanceof ExternalApiException && entry.data != null
        && clock.instant().isBefore(entry.fetchedAt.plus(MAX_STALE))) {
    stale = view(entry, true);
}`,
      },
      {
        id: 'lq-image-pipeline',
        tag: 'Defense-in-Depth · Transaction',
        title: '이미지 검증과 등록 실패 시 롤백',
        problem: '작은 파일도 해상도가 높으면 메모리가 부족해지고, 등록 실패 시 사진만 남을 수 있었습니다.',
        decision: '이미지를 열기 전에 해상도를 검사하고, 사진과 물품을 한 트랜잭션으로 저장했습니다.',
        verification: '손상되거나 해상도가 과도한 이미지는 거부됐고, 등록 실패 시 사진도 남지 않았습니다.',
        codeFile: 'backend/src/main/java/com/lostquest/service/ImageDecodeValidator.java',
        codeSnippet: `static void validate(byte[] content, String format) {
    DECODES.acquireUninterruptibly(); // 동시 디코드 최대 2건 제한으로 메모리 스파이크 차단
    try (ImageInputStream input = new MemoryCacheImageInputStream(new ByteArrayInputStream(content))) {
        reader = readerFor(format);
        List<String> warnings = new ArrayList<>();
        reader.addIIOReadWarningListener((source, warning) -> warnings.add(warning));
        reader.setInput(input, true, true);

        int width = reader.getWidth(0), height = reader.getHeight(0);
        long pixels = (long) width * height;
        long maxPixels = "webp".equals(format) ? MAX_WEBP_PIXELS : MAX_PIXELS;
        if (width <= 0 || height <= 0 || width > MAX_SIDE || height > MAX_SIDE || pixels > maxPixels) {
            throw new InvalidImageException("이미지 해상도가 너무 커요.");
        }
        // 전체 압축 스트림은 검증하되 디코드 래스터는 ~1MP로 제한
        ImageReadParam param = reader.getDefaultReadParam();
        int step = (int) Math.max(1, Math.ceil(Math.sqrt((double) pixels / TARGET_DECODED_PIXELS)));
        param.setSourceSubsampling(step, step, 0, 0);
        if (reader.read(0, param) == null || !warnings.isEmpty()) throw new InvalidImageException(UNREADABLE);
    } finally {
        if (reader != null) reader.dispose();
        DECODES.release();
    }
}`,
      },
    ],
    endpoints: [
      {
        method: 'POST',
        path: '/api/auth/social/{google|kakao}',
        auth: 'Public',
        summary: '소셜 ID Token / 인가코드 검증 및 기존 인증 이메일 계정 자동 연동',
        contract: '200 JWT | EMAIL_REQUIRED',
      },
      {
        method: 'POST',
        path: '/api/lost-items · /api/found-items',
        auth: 'Bearer JWT',
        summary: 'JSON 또는 Multipart 물품 등록 + 3단계 이미지 디코드 검증 + DB 원자 저장',
        contract: '201 DTO | 400 INVALID_IMAGE | 413',
      },
      {
        method: 'GET',
        path: '/api/lost-items/{id}/matches',
        auth: 'Owner Only',
        summary: '자체 습득물 + 경찰청 공공데이터 통합 100점 규칙 매칭 추천',
        contract: '200 ScoredMatch[] | 403',
      },
      {
        method: 'GET',
        path: '/api/public-items/{lost|found}',
        auth: 'Public',
        summary: 'Lease 트래픽 가드 + 12h Single-flight 캐시 경유 경찰청 실시간 조회',
        contract: '200 + CacheInfo | 503 Isolated',
      },
      {
        method: 'POST',
        path: '/api/returns/{id}/verify-owner',
        auth: 'Requester',
        summary: '행 잠금 기반 비공개 특징 검증 (오답 5회 초과 시 409 잠금)',
        contract: '200 | 409 LIMIT_EXCEEDED',
      },
      {
        method: 'POST',
        path: '/api/returns/{id}/approve · /verify-qr',
        auth: 'Finder / ADMIN',
        summary: '256-bit Nonce 기반 HMAC-SHA256 30분 1회용 QR 발급 및 상수시간 검증',
        contract: '200 ReturnResponse | 409',
      },
      {
        method: 'POST',
        path: '/api/returns/{id}/complete',
        auth: 'DB Role ADMIN',
        summary: '최종 반환 확정 · 물품 상태 변경 · 습득자 50 XP 1회 멱등 지급',
        contract: '200 Idempotent | 403',
      },
    ],
    schema: [
      {
        name: 'return_requests',
        role: '반환 워크플로 상태 머신 및 보안 검증 이력',
        constraints: ['qr_nonce (원문 미저장)', 'ownership_failed_attempts (행 잠금 카운터)', '진행 중 물품 수정/삭제 409 차단'],
      },
      {
        name: 'lost_items / found_items',
        role: '분실물·습득물 핵심 도메인 및 좌표/지역 메타',
        constraints: ['UTC 저장 / KST 표시', 'Soft Delete(CLOSED) 이력 보존', '소유 확인 답변 해시 전용 저장'],
      },
      {
        name: 'item_images',
        role: '물품 사진 바이너리 DB 저장소(DatabaseImageStorage)',
        constraints: ['UUID 파일명 강제(경로 조작 차단)', '물품 등록 트랜잭션과 원자적 롤백', 'CSP sandbox + nosniff'],
      },
      {
        name: 'experience_events',
        role: '등록·반환 활동 경험치 원장',
        constraints: ['UNIQUE uk_experience_user_event', '완료 재호출 시 중복 지급 차단'],
      },
      {
        name: 'match_notifications',
        role: '규칙 매칭 추천 및 활동 알림',
        constraints: ['분실물별 10분 Refresh 스로틀링', '숨김 글 생성 Race Condition DB 락 방어'],
      },
    ],
    screenshots: [
      {
        src: './assets/projects/lost-quest/home.png',
        previewY: 0,
        title: '메인 홈 — 통합 분실물 탐색 진입점',
        caption: 'PC/모바일 웹에서 자체 데이터·경찰청 공공데이터·로컬 AI 이미지 비교로 바로 연결되는 랜딩 화면',
        aspect: 'tall',
      },
      {
        src: './assets/projects/lost-quest/search.png',
        previewY: 60,
        title: '전국 통합 검색 & 데이터 동기화 상태',
        caption: 'LOST QUEST DB와 경찰청 API 상태를 분리 표시해 외부 지연에도 자체 탐색을 즉시 제공',
        aspect: 'wide',
      },
      {
        src: './assets/projects/lost-quest/matching.png',
        previewY: 64,
        title: '1차 규칙 매칭 + 2차 로컬 AI 매칭 파이프라인',
        caption: '백엔드 100점 규칙 점수와 브라우저 내 로컬 AI 사진 비교를 단계적으로 결합한 매칭 흐름',
        aspect: 'wide',
      },
      {
        src: './assets/projects/lost-quest/ai-compare.png',
        previewY: 58,
        title: '외부 전송 0건 브라우저 로컬 AI 비교',
        caption: 'DINOv2·CLIP 모델을 클라이언트에서 실행해 사진 유출 없이 외형·색상·분류 유사도를 계산',
        aspect: 'tall',
      },
    ],
  },
  {
    slug: 'codingedu',
    index: '03',
    title: 'CodingEdu',
    subtitle: 'Spring Boot 4 기반 풀스택 코딩 학습 플랫폼',
    tagline: '한곳에서 강의를 듣고 퀴즈와 코딩 챌린지에 도전합니다.',
    engineeringQuestion: '“Boot 4 전환과 지연 CSRF 환경에서 16개 LMS 테이블 무결성을 어떻게 지킬까?”',
    ownershipSummary:
      'Spring Security 6 CSRF 선로드 및 RBAC 인증·인가, 16개 JPA 엔티티/복합 UNIQUE 설계, Boot 3.4 → 4.1.1 마이그레이션, Gemini 멀티모델 폴백 AI 코치 및 모바일 UX 리드',
    scopeNote:
      '정적 GitHub Pages 데모는 발표·체험용으로 서버 상태를 모킹했으며, 실제 데이터 영속성과 보안 검증은 Spring Boot + MySQL/TiDB 환경 기준입니다.',
    uxChallenge:
      '강의 영상·문제 풀이·커뮤니티가 따로 떨어져 학습 습관이 끊기기 쉬웠고, Spring Security 6 환경에서 첫 AJAX 클릭이 CSRF 오류로 실패할 수 있었습니다.',
    systemSolution:
      '16개 정규화 테이블과 복합 UNIQUE 제약으로 학습 진도를 안정적으로 기록하고, CSRF 쿠키 강제 로드 필터와 Gemini 멀티모델 폴백 AI 코치를 구축했습니다.',
    category: '팀 프로젝트 · 풀스택 LMS',
    period: '2026.03 — 2026.10',
    teamInfo: '팀 프로젝트 · 백엔드 및 전체 아키텍처 리드 (103+ 커밋)',
    role: '백엔드 리드 · 보안 · 마이그레이션',
    accent: {
      hex: '#4F46E5',
      deepHex: '#4338CA',
      rgb: '79, 70, 229',
      softBg: 'rgba(79, 70, 229, 0.10)',
      border: 'rgba(79, 70, 229, 0.28)',
      text: '#4338CA',
      badge: 'bg-indigo-600/10 text-indigo-800 border-indigo-600/20 dark:bg-indigo-400/12 dark:text-indigo-300 dark:border-indigo-400/25',
    },
    githubUrl: 'https://github.com/yseho031018/coding-edu',
    demoUrl: 'https://yseho031018.github.io/coding-edu/demo/',
    demoLabel: '라이브 데모',
    coverImage: './assets/projects/codingedu/home.png',
    coverFocal: 'object-top',
    heroHotspots: [
      {
        id: 'ce-pin-progress',
        x: 19,
        y: 62,
        badge: '01',
        title: '312개 레슨 진도 추적 · 중복 방지 무결성',
        detail: '복합 UNIQUE(user_id, lang, lesson_idx) 제약으로 빠른 중복 클릭에도 학습 기록과 개인 노트가 정확히 1건만 유지됩니다.',
        targetTab: 'api-schema',
      },
      {
        id: 'ce-pin-security',
        x: 76,
        y: 11,
        badge: '02',
        title: 'Spring Security 6 CSRF 지연 로드 해결',
        detail: 'OncePerRequestFilter에서 CSRF 토큰을 선로드해 첫 페이지 진입 직후의 좋아요·완료 AJAX 요청 오류를 없앴습니다.',
        targetTab: 'deep-dive',
      },
      {
        id: 'ce-pin-ai',
        x: 89,
        y: 86,
        badge: '03',
        title: 'Gemini 멀티모델 폴백 AI 도우미',
        detail: '외부 LLM 응답 지연(5s/12s 타임아웃)이나 한도 초과 시 예비 모델로 자동 전환해 학습 흐름이 끊기지 않도록 분리했습니다.',
        targetTab: 'deep-dive',
      },
    ],
    summary:
      '강의 시청·진도 관리·개인 노트·제한시간 퀴즈·루틴 챌린지·커뮤니티·관리자 대시보드·Gemini AI 학습 코치까지 하나의 도메인으로 설계한 코딩 교육 플랫폼입니다. Spring Boot 3.4에서 4.1.1 메이저 마이그레이션과 Spring Security 6 보안 체계, 16개 정규화 테이블을 완결했습니다.',
    metrics: [
      { value: 'Boot 4.1', label: '메이저 업그레이드' },
      { value: '16 Tables', label: '정규화 스키마' },
      { value: '103+', label: '본인 주도 커밋' },
      { value: '14', label: 'Controllers' },
    ],
    invariants: [
      {
        label: 'UNIQUE PROGRESS',
        rule: '1인 1레슨 완료·노트 중복 저장 불가',
        detail: 'UNIQUE(user_id, lang, lesson_idx) 제약으로 빠른 연타에도 진도율 왜곡 차단',
      },
      {
        label: 'EAGER CSRF',
        rule: '모든 첫 AJAX 쓰기 요청에 CSRF 쿠키 보장',
        detail: 'BasicAuthenticationFilter 직후 CsrfToken.getToken() 강제 로드',
      },
      {
        label: 'AI ISOLATION',
        rule: '외부 LLM 실패가 학습 본 경로를 막지 않음',
        detail: '5s/12s 타임아웃 + 예비 모델 순차 시도 후 실패 시 Optional.empty()로 폴백',
      },
    ],
    errorContracts: [
      {
        code: '302 / 401 REDIRECT',
        situation: '비인증 사용자가 마이페이지·설정·관리자 경로 접근',
        clientAction: '로그인 페이지 리다이렉트 후 세션 복귀',
      },
      {
        code: '403 FORBIDDEN',
        situation: '일반 USER의 /admin/** 접근 또는 CSRF 토큰 누락',
        clientAction: '관리자 경로 차단 · 정상 세션에는 쿠키 선로드로 오탐 방지',
      },
      {
        code: 'FALLBACK EMPTY',
        situation: 'Gemini API 키 미설정·쿼터 초과·12초 응답 지연',
        clientAction: '예비 모델 순차 폴백 후 기본 안내 문구로 학습 화면 정상 유지',
      },
    ],
    evidenceLinks: [
      {
        label: 'SecurityConfig.java (CSRF 선로드 · RBAC)',
        kind: 'code',
        url: 'https://github.com/yseho031018/coding-edu/blob/main/src/main/java/com/codingedu/config/SecurityConfig.java',
      },
      {
        label: 'GeminiAiService.java (멀티모델 폴백)',
        kind: 'code',
        url: 'https://github.com/yseho031018/coding-edu/blob/main/src/main/java/com/codingedu/service/GeminiAiService.java',
      },
      {
        label: 'SecurityConfigIntegrationTest.java',
        kind: 'test',
        url: 'https://github.com/yseho031018/coding-edu/blob/main/src/test/java/com/codingedu/config/SecurityConfigIntegrationTest.java',
      },
      {
        label: 'docs/DATABASE.md (16개 테이블 ERD 명세)',
        kind: 'doc',
        url: 'https://github.com/yseho031018/coding-edu/blob/main/docs/DATABASE.md',
      },
    ],
    highlights: [
      'Spring Security 6 지연 CSRF 로드 이슈를 OncePerRequestFilter 강제 로드로 해결하고 RBAC(/admin/**) · BCrypt · Remember-Me 구축',
      'Spring Boot 3.4 → 4.1.1 메이저 업그레이드 과정에서 분리된 테스트 스타터와 Jackson 3 API를 직접 마이그레이션 및 CI 안정화',
      '16개 LMS JPA 엔티티에 복합 UNIQUE 무결성 제약과 prod ddl-auto=validate 적용 + Gemini API 멀티모델 폴백 AI 코치 연동',
    ],
    stack: [
      'Java 21',
      'Spring Boot 4.1.1',
      'Spring Security 6',
      'Thymeleaf',
      'Spring Data JPA',
      'MySQL / TiDB',
      'Gemini API',
      'JUnit 5',
      'Tailwind CSS',
      'GitHub Actions',
    ],
    architectureSummary:
      'SSR(Thymeleaf)과 비동기 AJAX API가 공존하는 하이브리드 웹 구조에서 CSRF 쿠키 일관성, 도메인 무결성, 외부 AI 호출 격리를 중심으로 계층을 설계했습니다.',
    architectureNodes: [
      {
        id: 'web-ssr',
        label: 'Thymeleaf SSR + Mobile',
        sublabel: 'Desktop · Mobile UI · Demo',
        layer: 'client',
        x: 140,
        y: 82,
        classes: ['templates/', 'docs/demo/', 'roadmap.js'],
        summary:
          '서버 렌더링 기반 페이지와 AJAX 진도/좋아요/AI 채팅 인터랙션을 결합했으며, 반응형 앱 스타일 모바일 UI와 GitHub Pages 정적 체험 데모까지 구축했습니다.',
        policies: [
          'Tailwind CSS 3 빌드 파이프라인 및 다크모드 지원',
          'CSRF 토큰 헤더 자동 주입으로 AJAX 쓰기 요청 보호',
        ],
      },
      {
        id: 'sec-filter',
        label: 'Spring Security 6 Chain',
        sublabel: 'CSRF Eager Load · RBAC',
        layer: 'edge',
        x: 520,
        y: 82,
        classes: [
          'SecurityConfig.java',
          'CustomUserDetails.java',
          'CustomUserDetailsService.java',
        ],
        summary:
          '폼 로그인, 30일 Remember-Me, 세션 무효화 로그아웃, /admin/** 관리자 권한 분리를 담당하며 CSRF 쿠키 지연 로드 문제를 필터 체인에서 해결했습니다.',
        policies: [
          'BasicAuthenticationFilter 직후 CsrfToken.getToken() 강제 실행',
          'SecurityConfigIntegrationTest로 인증/인가/CSRF 회귀 검증',
        ],
      },
      {
        id: 'lms-services',
        label: 'LMS Domain Services',
        sublabel: 'Lesson · Quiz · Challenge',
        layer: 'core',
        x: 520,
        y: 222,
        classes: [
          'LessonService.java',
          'LearningRoadmapService.java',
          'QuizService.java',
          'ChallengeService.java',
          'PostService.java',
        ],
        summary:
          '14개 컨트롤러와 11개 서비스가 11개 언어 코스·312개 레슨 진도·제한시간 퀴즈 채점·챌린지 루틴·커뮤니티 알림 도메인을 일관되게 처리합니다.',
        policies: [
          'JSON 커리큘럼(lesson-courses.json)과 DB 카탈로그 하이브리드 매핑',
          'DataInitializer 기반 개발용 시드 및 prod 분리',
        ],
      },
      {
        id: 'ai-coach',
        label: 'Gemini AI Coach',
        sublabel: 'Multi-Model · Timeout Guard',
        layer: 'external',
        x: 900,
        y: 222,
        classes: ['GeminiAiService.java', 'QuizAiCoachService.java', 'AiChatController.java'],
        summary:
          '학습자 질문과 퀴즈 오답 기록을 문맥으로 전달해 해설을 생성합니다. 특정 모델 쿼터 초과나 일시 오류 시 설정된 예비 모델 리스트로 자동 폴백합니다.',
        policies: [
          'Java HttpClient 연결 5초 / 응답 12초 타임아웃 적용',
          'API 키 미설정·실패 시 Optional.empty()로 본 서비스 무중단 유지',
        ],
      },
      {
        id: 'tidb',
        label: 'MySQL / TiDB',
        sublabel: '16 Normalized Tables · validate',
        layer: 'data',
        x: 520,
        y: 362,
        classes: ['16 JPA Entities', '14 Repositories', 'docs/DATABASE.md'],
        summary:
          '사용자·강의·진도·노트·퀴즈·응시 상세·챌린지·커뮤니티·알림을 16개 테이블로 정규화하고, 운영 프로필은 ddl-auto=validate로 스키마 일치를 검증합니다.',
        policies: [
          'UNIQUE(user_id, lang, lesson_idx) 중복 완료/노트 방지',
          'UNIQUE(user_id, challenge_id) 중복 챌린지 참여 방지',
          'H2 MySQL 호환 모드 기반 격리 통합 테스트',
        ],
      },
    ],
    architectureEdges: [
      { from: 'web-ssr', to: 'sec-filter', label: 'Session+CSRF' },
      { from: 'sec-filter', to: 'lms-services', label: 'RBAC Dispatch' },
      { from: 'lms-services', to: 'tidb', label: 'JPA · TiDB' },
      { from: 'lms-services', to: 'ai-coach', label: 'Fallback AI', dashed: true },
    ],
    deepDives: [
      {
        id: 'ce-csrf-security',
        tag: 'Spring Security 6',
        title: '첫 요청의 CSRF 인증 오류 해결',
        problem: '페이지를 열 때 CSRF 쿠키가 없어 첫 저장 요청이 403 오류로 거부됐습니다.',
        decision: '보안 필터에서 CSRF 토큰을 미리 읽어 첫 화면부터 쿠키가 발급되도록 했습니다.',
        verification: '통합 테스트로 토큰 유무에 따른 요청 처리와 관리자 권한 제한을 확인했습니다.',
        codeFile: 'src/main/java/com/codingedu/config/SecurityConfig.java',
        codeSnippet: `@Bean
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    CookieCsrfTokenRepository csrfRepo = CookieCsrfTokenRepository.withHttpOnlyFalse();
    CsrfTokenRequestAttributeHandler requestHandler = new CsrfTokenRequestAttributeHandler();
    requestHandler.setCsrfRequestAttributeName("_csrf");

    http
        .csrf(csrf -> csrf
            .csrfTokenRepository(csrfRepo)
            .csrfTokenRequestHandler(requestHandler)
        )
        // Spring Security 6 지연 로드 문제 해결: 매 요청마다 CSRF 토큰 강제 평가
        .addFilterAfter(new OncePerRequestFilter() {
            @Override
            protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
                    throws ServletException, IOException {
                CsrfToken token = (CsrfToken) req.getAttribute(CsrfToken.class.getName());
                if (token != null) token.getToken();
                chain.doFilter(req, res);
            }
        }, BasicAuthenticationFilter.class)
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated()
        );
    return http.build();
}`,
      },
      {
        id: 'ce-boot4-migration',
        tag: 'Framework Migration · CI',
        title: 'Spring Boot 4 전환 후 빌드 복구',
        problem: 'Spring Boot 4에서 테스트 모듈과 Jackson 패키지가 바뀌어 빌드가 실패했습니다.',
        decision: '웹과 보안 테스트 모듈을 추가하고, JSON 처리 코드를 Jackson 3에 맞췄습니다.',
        verification: 'PR마다 GitHub Actions에서 전체 테스트와 배포용 JAR 생성을 확인했습니다.',
        codeFile: 'pom.xml',
        codeSnippet: `<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.1.1</version>
</parent>

<!-- Spring Boot 4: MockMvc / @WebMvcTest 분리 모듈 명시 -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc-test</artifactId>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security-test</artifactId>
    <scope>test</scope>
</dependency>`,
      },
      {
        id: 'ce-gemini-fallback',
        tag: 'Resilient AI Integration',
        title: 'Gemini 장애에도 퀴즈 결과 표시',
        problem: 'AI 응답이 늦어지면 퀴즈 결과까지 기다려야 했습니다.',
        decision: '연결은 5초, 요청은 12초로 제한했습니다. 모델이 실패하면 다음 모델을 시도합니다.',
        verification: 'API 키가 없거나 Gemini가 오류를 반환해도 학습 화면과 퀴즈 결과가 표시됩니다.',
        codeFile: 'src/main/java/com/codingedu/service/GeminiAiService.java',
        codeSnippet: `public Optional<String> generateText(String systemInstruction, String userPrompt) {
    if (!isConfigured() || userPrompt == null || userPrompt.isBlank()) {
        return Optional.empty();
    }
    String requestBody = buildRequestBody(systemInstruction, userPrompt);

    // 우선순위 모델 목록을 순회하며 장애·한도 초과 시 다음 모델로 자동 폴백
    for (String model : models) {
        Optional<String> generated = generateTextWithModel(model, requestBody);
        if (generated.isPresent()) {
            return generated;
        }
    }
    return Optional.empty();
}`,
      },
    ],
    endpoints: [
      {
        method: 'GET',
        path: '/learn · /learn/{lang}',
        auth: 'Public / Progress Auth',
        summary: '11개 언어 코스 카탈로그, 레슨 진도율, 로드맵, 개인 노트 조회',
        contract: '200 SSR View',
      },
      {
        method: 'POST',
        path: '/learn/{lang}/complete · /note',
        auth: 'Session + CSRF',
        summary: '레슨 완료 처리 및 개인 학습 노트 저장 (복합 UNIQUE 기반 중복 방지)',
        contract: '200 JSON | 403 CSRF',
      },
      {
        method: 'POST',
        path: '/quiz/{id}/submit',
        auth: 'Session + CSRF',
        summary: '제한시간 퀴즈 채점, 문항별 정오답 상세 기록 및 AI 오답 코칭',
        contract: '200 QuizResult + Details',
      },
      {
        method: 'POST',
        path: '/challenge/{id}/join · /complete',
        auth: 'Session + CSRF',
        summary: '루틴 챌린지 참여/완료 및 GitHub 제출 링크 저장',
        contract: '302 / 200',
      },
      {
        method: 'POST',
        path: '/api/ai/chat',
        auth: 'CSRF',
        summary: 'Gemini 멀티모델 폴백 기반 실시간 코딩 질의응답',
        contract: '200 Answer | Fallback',
      },
      {
        method: 'GET',
        path: '/admin/**',
        auth: 'ROLE_ADMIN',
        summary: '사용자 권한, 퀴즈·문항, 챌린지, 게시글 통합 관리자 대시보드',
        contract: '200 | 403 Forbidden',
      },
    ],
    schema: [
      {
        name: 'learning_progress / lesson_notes',
        role: '회원별 레슨 완료 이력 및 1인 1레슨 학습 노트',
        constraints: ['UNIQUE(user_id, lang, lesson_idx)', 'FK → users'],
      },
      {
        name: 'quizzes · questions · choices',
        role: '주제·난이도·제한시간별 퀴즈와 문항·보기·해설 계층',
        constraints: ['1:N 정규화 계층', '문항 정렬 순서(order_num)'],
      },
      {
        name: 'quiz_results · quiz_result_details',
        role: '응시 헤더 점수와 문항 단위 선택지·정오답 추적',
        constraints: ['selected_choice_id NULL 허용(미응답 구분)', 'AI 오답 코치 분석 원천 데이터'],
      },
      {
        name: 'challenges · challenge_participations',
        role: '루틴 챌린지 공고 및 참여·완료·GitHub 제출 기록',
        constraints: ['UNIQUE(user_id, challenge_id)', 'completed_at 기반 진행/완료 상태 판별'],
      },
      {
        name: 'posts · comments · post_likes · notifications',
        role: '커뮤니티 게시판, 좋아요 동기화 캐시, 사용자 활동 알림',
        constraints: ['like_count 비정규화 동기화', '카테고리 분류(qna/tips/study/free)'],
      },
    ],
    screenshots: [
      {
        src: './assets/projects/codingedu/home.png',
        previewY: 0,
        title: '메인 홈 — 강의·퀴즈·학습 지표 대시보드',
        caption: '11개 코스·312개 레슨·퀴즈·AI 도우미를 한눈에 연결하는 메인 화면',
        aspect: 'wide',
      },
      {
        src: './assets/projects/codingedu/learn.png',
        previewY: 22,
        title: '언어별 강의 목록 및 실시간 진도율',
        caption: '카테고리 필터링과 개인 학습 진도율 위젯을 통합한 강의 탐색 화면',
        aspect: 'wide',
      },
      {
        src: './assets/projects/codingedu/challenge.png',
        previewY: 24,
        title: '루틴 챌린지 학습 습관 시스템',
        caption: '강의·퀴즈·노트를 일일 루틴으로 묶어 참여 및 완료 이력을 관리하는 챌린지 화면',
        aspect: 'wide',
      },
      {
        src: './assets/projects/codingedu/mypage.png',
        previewY: 25,
        title: '마이페이지 — 과목별 학습 진도 및 활동 기록',
        caption: '회원별 언어 진도율, 퀴즈 이력, 작성 글과 관리자 진입점을 통합 제공',
        aspect: 'wide',
      },
      {
        src: './assets/projects/codingedu/admin.png',
        previewY: 30,
        title: 'ROLE_ADMIN 전용 관리자 대시보드',
        caption: 'Spring Security RBAC로 보호되는 회원·퀴즈·챌린지·게시글 통합 관리 콘솔',
        aspect: 'wide',
      },
    ],
  },
  {
    slug: 'my-music',
    index: '04',
    title: 'My Music',
    subtitle: '개인 음원 스트리밍 서버 & 3-플랫폼 생태계',
    tagline: '집 PC에 저장한 음악을 휴대폰과 데스크톱에서 듣습니다.',
    engineeringQuestion: '“DB 없는 홈서버와 모바일·데스크톱을 어떻게 끊김 없이 원격 제어할까?”',
    ownershipSummary:
      '100% 단독 설계·구현 — Java 25/Spring Boot 4.1 스트리밍 서버, 4단계 커버 캐시, 8088 원격 제어 데몬(GUI/Headless), Android 네이티브 앱, Electron Windows 인스톨러',
    scopeNote:
      '개인 LAN/홈서버 실사용 목적 프로젝트로 다중 테넌트 인증·HTTPS 게이트웨이는 범위 밖이며, 단일 사용자 환경의 무설치 운영과 오프라인 복원력에 집중했습니다.',
    uxChallenge:
      '집 PC에 저장된 음원을 밖에서 듣고 싶어도 서버를 켜러 PC 앞에 가야 했고, Wi-Fi와 외부망이 바뀔 때마다 접속 주소가 끊기는 불편이 있었습니다.',
    systemSolution:
      '폰에서 서버를 원격 Start/Stop하는 8088 제어 데몬, 멀티 IP 자동 전환, 4단계 앨범 커버 캐싱을 설계해 Android·Windows 앱을 하나로 연결했습니다.',
    category: '개인 프로젝트 · 멀티플랫폼',
    period: '2026.09 — 2026.11',
    teamInfo: '개인 프로젝트 · 100% 단독 설계 및 구현 (29 커밋)',
    role: '1인 설계 · 서버 · 모바일 · 데스크톱',
    accent: {
      hex: '#D97706',
      deepHex: '#B45309',
      rgb: '217, 119, 6',
      softBg: 'rgba(217, 119, 6, 0.10)',
      border: 'rgba(217, 119, 6, 0.28)',
      text: '#B45309',
      badge: 'bg-amber-600/10 text-amber-800 border-amber-600/20 dark:bg-amber-400/12 dark:text-amber-300 dark:border-amber-400/25',
    },
    githubUrl: 'https://github.com/yseho031018/my-music',
    heroHotspots: [],
    summary:
      '개인 PC를 나만의 음악 스트리밍 서버로 운영하기 위해 Java 25 + Spring Boot 4.1 서버, GUI/Headless 원격 제어 데몬(8088 포트), Android 네이티브 턴테이블 앱, Electron Windows 데스크톱 앱(NSIS 인스톨러)까지 전 계층을 단독으로 설계·연결한 멀티플랫폼 시스템입니다.',
    metrics: [
      { value: 'Java 25', label: 'Spring Boot 4.1' },
      { value: '4-Tier', label: '커버 캐시 파이프라인' },
      { value: '3 Apps', label: '웹 · Android · Win' },
      { value: '100%', label: '1인 단독 구현' },
    ],
    invariants: [
      {
        label: 'STABLE HASH ID',
        rule: '곡 추가·삭제에도 기존 음원 ID 불변',
        detail: '파일명 해시(hashCode & 0x7fffffff)로 Android SQLite 오프라인 매핑 깨짐 방지',
      },
      {
        label: 'SAFE LIFECYCLE',
        rule: '데몬 종료 시 하위 서버 프로세스 잔존 0건',
        detail: 'JVM ShutdownHook으로 Ctrl+C·종료 시 하위 Spring Boot 프로세스 일괄 정리',
      },
      {
        label: 'PATH SANITIZE',
        rule: '업로드 경로 조작 차단 및 삭제 캐시 동기화',
        detail: 'new File(name).getName() 검증 및 삭제 시 MP3·JSON·커버 캐시 원자적 정리',
      },
    ],
    errorContracts: [
      {
        code: '400 BAD_REQUEST',
        situation: '빈 파일 또는 MP3 외 확장자 업로드 시도',
        clientAction: '업로드 거부 사유 표시 및 파일 재선택 유도',
      },
      {
        code: '404 NOT_FOUND',
        situation: '삭제된 곡 ID 스트리밍·커버 요청 또는 삭제 재호출',
        clientAction: '플레이어 기본 아트워크 표시 및 목록 갱신',
      },
      {
        code: '413 CONTENT_TOO_LARGE',
        situation: '100MB 초과 대용량 음원 업로드',
        clientAction: 'MaxUploadSizeExceededException 명시적 용량 안내',
      },
    ],
    evidenceLinks: [
      {
        label: 'MusicService.java (해시 ID · 4단계 커버 캐시)',
        kind: 'code',
        url: 'https://github.com/yseho031018/my-music/blob/main/src/main/java/com/mymusic/music_server/service/MusicService.java',
      },
      {
        label: 'MusicController.java (스트리밍 · 업로드 · 413)',
        kind: 'code',
        url: 'https://github.com/yseho031018/my-music/blob/main/src/main/java/com/mymusic/music_server/controller/MusicController.java',
      },
      {
        label: 'tools/ServerManager.java (8088 원격 제어 데몬)',
        kind: 'code',
        url: 'https://github.com/yseho031018/my-music/blob/main/tools/ServerManager.java',
      },
    ],
    highlights: [
      '파일명 해시 기반 영구 고정 ID + ConcurrentHashMap/JSON 디스크 캐시 + 4단계 앨범 커버 폴백(ID3v2 → 로컬 → 디스크 캐시 → 온라인 자동 다운로드)',
      '단일 Java 코드로 Windows 트레이 GUI와 Linux/Win Headless 데몬을 동시 지원하는 ServerManager(8088 원격 HTTP 제어 + JVM ShutdownHook)',
      '동일 REST API 위에서 Android 네이티브(멀티 IP 자동 페일오버·SQLite 오프라인·PCM 파동·한글 발음 변환)와 Electron Windows 인스톨러까지 통합',
    ],
    stack: [
      'Java 25',
      'Spring Boot 4.1.1',
      'MP3agic (ID3)',
      'Java HttpServer Daemon',
      'REST Streaming',
      'Android Native (Java)',
      'SQLite',
      'Electron 35',
      'NSIS Installer',
    ],
    architectureSummary:
      '별도 DB 설치 없이도 즉시 기동되는 파일시스템 기반 스트리밍 백엔드와, 스마트폰에서 서버 프로세스 자체를 원격 Start/Stop 할 수 있는 제어 데몬을 분리 설계했습니다.',
    architectureNodes: [
      {
        id: 'android-client',
        label: 'Android Native App',
        sublabel: 'Multi-IP · SQLite · Turntable',
        layer: 'client',
        x: 140,
        y: 95,
        classes: [
          'MusicApi.java',
          'MusicDatabase.java',
          'TurntableView.java',
          'LocalMusicImporter.java',
        ],
        summary:
          '내부 Wi-Fi와 외부 주소를 자동 전환하는 멀티 IP 페일오버, SQLite 오프라인 보관함, 휴대폰 MP3 서버 업로드, PCM 오디오 파동과 영·일 한글 발음 싱크 가사를 지원합니다.',
        policies: [
          '서버 연결 불가 시 SQLite 오프라인 음원 자동 전환',
          '앨범 커버 컬러 추출 → 1.1s 다크 테마 동적 전환',
        ],
      },
      {
        id: 'desktop-client',
        label: 'Windows Desktop App',
        sublabel: 'Electron 35 · NSIS Installer',
        layer: 'client',
        x: 140,
        y: 295,
        classes: ['main.js', 'preload.cjs', 'lyrics.js', 'renderer/turntable.js'],
        summary:
          'Windows 환경에서 독립 실행되는 턴테이블 데스크톱 앱으로, electron-builder NSIS 인스톨러 패키징과 자동 테스트 스크립트까지 완비했습니다.',
        policies: [
          'Preload 컨텍스트 격리 + 로컬/서버 스트림 통합 재생',
          '단일 명령(npm run dist)으로 아이콘 생성부터 NSIS 빌드 완료',
        ],
      },
      {
        id: 'server-manager',
        label: 'ServerManager Daemon',
        sublabel: 'Port 8088 · GUI & Headless',
        layer: 'edge',
        x: 520,
        y: 95,
        classes: ['tools/ServerManager.java', 'RunServerManagerHeadless.ps1', 'run-server-manager.sh'],
        summary:
          '음악 서버 프로세스의 생명주기를 관리하는 제어 데몬입니다. Windows에서는 트레이 GUI로, 서버/로그인 자동실행 환경에서는 Headless 데몬으로 동작합니다.',
        policies: [
          '경량 com.sun.net.httpserver로 모바일 원격 Start/Stop 수신',
          'JVM ShutdownHook으로 종료 시 하위 Spring Boot 프로세스 안전 정리',
        ],
      },
      {
        id: 'music-api',
        label: 'Spring Boot Server',
        sublabel: 'Port 8080 · 4-Tier Cover Cache',
        layer: 'core',
        x: 520,
        y: 295,
        classes: ['MusicController.java', 'MusicService.java', 'Song.java'],
        summary:
          'MP3 파일 스트리밍, 100MB 업로드, 삭제, 메타데이터 전체 갱신을 제공합니다. 파일명 해시 ID와 메모리/디스크 이중 캐시로 재시작 후에도 일관된 ID와 빠른 응답을 유지합니다.',
        policies: [
          'Cache-Control: public, max-age=86400 커버 응답 캐싱',
          'MaxUploadSizeExceededException → HTTP 413 명시적 핸들링',
        ],
      },
      {
        id: 'fs-cache',
        label: 'Filesystem & Cache',
        sublabel: 'music/*.mp3 · metadata.json',
        layer: 'data',
        x: 900,
        y: 295,
        classes: ['music/*.mp3', '.cache/covers/{id}.jpg', '.cache/metadata_cache.json'],
        summary:
          'DB 서버 없이 로컬 폴더 자체가 단일 진실 공급원(SSOT)이 되며, 온라인 보정 메타데이터와 커버 이미지는 숨김 캐시 디렉터리에 영속화됩니다.',
        policies: [
          'ID3v2 → 동반 이미지 → 디스크 캐시 → 온라인 조회 4단계 폴백',
          'new File(originalFilename).getName()으로 업로드 경로 조작 차단',
        ],
      },
    ],
    architectureEdges: [
      { from: 'android-client', to: 'server-manager', label: 'Remote :8088', dashed: true },
      { from: 'android-client', to: 'music-api', label: 'REST :8080' },
      { from: 'desktop-client', to: 'music-api', label: 'Stream :8080' },
      { from: 'server-manager', to: 'music-api', label: 'Lifecycle' },
      { from: 'music-api', to: 'fs-cache', label: 'ID3 + Cache' },
    ],
    deepDives: [
      {
        id: 'mm-cover-pipeline',
        tag: 'Backend Caching · Streaming',
        title: '곡 ID 유지와 앨범 커버 캐싱',
        problem: '목록 순서로 곡을 구분하면 곡을 추가하거나 삭제할 때 즐겨찾기가 다른 곡을 가리켰습니다.',
        decision: '파일명으로 곡 ID를 만들고, 앨범 커버는 음원·폴더·캐시·온라인 순으로 찾습니다.',
        verification: '곡을 추가해도 기존 ID가 유지되고, 삭제할 때는 해당 곡의 정보와 커버도 정리됩니다.',
        codeFile: 'src/main/java/com/mymusic/music_server/service/MusicService.java',
        codeSnippet: `// 곡 순서가 바뀌어도 오프라인 DB 매핑이 유지되는 파일명 기반 고정 ID
public int generateId(Path path) {
    return path.getFileName().toString().hashCode() & 0x7fffffff;
}

// 4단계 앨범 커버 파이프라인: ID3v2 -> 로컬 동반 이미지 -> 디스크 캐시 -> 온라인 보정
public AlbumCover getAlbumCover(int id) throws IOException {
    Path path = getMusicFile(id);
    if (path == null) return null;

    // 1) MP3 내장 ID3v2 태그   2) 동반 이미지(.jpg/.png/.webp)
    AlbumCover embeddedOrLocal = readEmbeddedOrLocalCover(path);
    if (embeddedOrLocal != null) return embeddedOrLocal;

    // 3) 디스크 캐시(.cache/covers/{id}.jpg) 히트 확인
    Path cachedCoverPath = coversDir.resolve(id + ".jpg");
    if (Files.exists(cachedCoverPath)) {
        return new AlbumCover(Files.readAllBytes(cachedCoverPath), "image/jpeg");
    }
    // 4) 온라인 메타데이터 보정 후 이미지 다운로드 및 디스크 캐싱
    return downloadAndCacheOnlineCover(id, path, cachedCoverPath);
}`,
      },
      {
        id: 'mm-daemon-control',
        tag: 'System Programming · Ops',
        title: '휴대폰으로 음악 서버 제어하기',
        problem: '외출 중 음악 서버를 다시 켜려면 원격 데스크톱에 접속해야 했습니다.',
        decision: '모바일 앱에서 서버를 제어할 수 있게 했습니다. 서버 종료 시 하위 프로세스도 정리합니다.',
        verification: 'Windows 로그인 시 자동 실행과 Linux에서의 백그라운드 실행을 확인했습니다.',
        codeFile: 'tools/ServerManager.java',
        codeSnippet: `public static void main(String[] args) {
    boolean headlessMode = GraphicsEnvironment.isHeadless();
    for (String arg : args) {
        if ("--headless".equalsIgnoreCase(arg) || "--daemon".equalsIgnoreCase(arg)) {
            headlessMode = true;
            break;
        }
    }
    if (headlessMode) {
        new ServerManager(true);  // Linux / Windows 백그라운드 데몬 모드
    } else {
        SwingUtilities.invokeLater(() -> new ServerManager(false).window.setVisible(true));
    }
}
// 생성자 공통 초기화: 8088 원격 제어 서버 + 안전한 하위 프로세스 정리 훅
startControlServer();
Runtime.getRuntime().addShutdownHook(new Thread(this::cleanupOnExit));`,
      },
      {
        id: 'mm-multi-client',
        tag: 'Cross-Platform Architecture',
        title: '웹·모바일·PC에서 같은 음악 듣기',
        problem: '기기마다 같은 곡 목록이 필요했고, 휴대폰은 네트워크가 바뀌면 서버 주소도 달라졌습니다.',
        decision: '세 앱이 같은 음악 API를 사용합니다. Android 앱은 연결이 끊기면 다른 서버 주소를 시도합니다.',
        verification: '휴대폰에서 곡을 올리고 목록을 갱신하면 웹과 PC에도 같은 곡과 커버가 나타납니다.',
        codeFile: 'src/main/java/com/mymusic/music_server/controller/MusicController.java',
        codeSnippet: `@GetMapping("/{id}/stream")
public ResponseEntity<Resource> streamSong(@PathVariable int id) throws IOException {
    Path path = musicService.getMusicFile(id);
    if (path == null) return ResponseEntity.notFound().build();
    return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType("audio/mpeg"))
            .body(new UrlResource(path.toUri()));
}

@GetMapping("/{id}/cover")
public ResponseEntity<byte[]> getAlbumCover(@PathVariable int id) throws IOException {
    MusicService.AlbumCover cover = musicService.getAlbumCover(id);
    if (cover == null || cover.data() == null) return ResponseEntity.notFound().build();
    return ResponseEntity.ok()
            .header(HttpHeaders.CACHE_CONTROL, "public, max-age=86400")
            .contentType(MediaType.parseMediaType(cover.mimeType()))
            .body(cover.data());
}`,
      },
    ],
    endpoints: [
      {
        method: 'GET',
        path: '/api/songs',
        auth: 'LAN / Multi-IP',
        summary: 'MP3 폴더 스캔 + 메모리/디스크 캐시 기반 전체 곡 메타데이터 목록',
        contract: '200 Song[]',
      },
      {
        method: 'GET',
        path: '/api/songs/{id}/stream',
        auth: 'LAN / Multi-IP',
        summary: 'UrlResource 기반 audio/mpeg 스트리밍 전송',
        contract: '200 audio/mpeg | 404',
      },
      {
        method: 'GET',
        path: '/api/songs/{id}/cover',
        auth: 'LAN / Multi-IP',
        summary: '4단계 폴백 커버 추출 및 24시간 Cache-Control 응답',
        contract: '200 image/* | 404',
      },
      {
        method: 'POST',
        path: '/api/songs/upload',
        auth: 'LAN / Multi-IP',
        summary: '스마트폰/웹 MP3 업로드(최대 100MB, 경로 조작 차단, 캐시 선택 갱신)',
        contract: '201 Song | 400 | 413',
      },
      {
        method: 'POST',
        path: '/api/songs/refresh',
        auth: 'LAN / Multi-IP',
        summary: '전체 음원 ID3 · 온라인 메타데이터 및 커버 캐시 일괄 재동기화',
        contract: '200 Song[]',
      },
      {
        method: 'DELETE',
        path: '/api/songs/{id}',
        auth: 'LAN / Multi-IP',
        summary: '음원 파일 · 메모리 캐시 · 디스크 커버 캐시 원자적 정리',
        contract: '204 No Content | 404',
      },
    ],
    schema: [
      {
        name: 'music/*.mp3 (SSOT)',
        role: '무DB 파일시스템 기반 음원 저장소',
        constraints: ['파일명 해시 양수 고정 ID(hashCode & 0x7fffffff)', 'safeName 경로 조작 방지'],
      },
      {
        name: '.cache/metadata_cache.json',
        role: 'ConcurrentHashMap과 동기화되는 영속 메타데이터 캐시',
        constraints: ['lastModified 변경 감지', '서버 재시작 시 @PostConstruct 자동 적재'],
      },
      {
        name: '.cache/covers/{id}.jpg',
        role: '온라인 보정 앨범 아트워크 디스크 캐시',
        constraints: ['HTTP max-age=86400', '음원 삭제 시 동반 삭제'],
      },
      {
        name: 'Android MusicDatabase (SQLite)',
        role: '모바일 오프라인 캐시 및 로컬 음원 메타데이터 저장소',
        constraints: ['멀티 IP 페일오버 시 오프라인 보관함 자동 유지'],
      },
    ],
    screenshots: [],
  },
]

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
