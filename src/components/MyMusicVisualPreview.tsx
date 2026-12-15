import { useState } from 'react'
import { Monitor, Pause, Play, Radio, Server, Smartphone } from 'lucide-react'

interface MyMusicVisualPreviewProps {
  compact?: boolean
}

type DeviceTab = 'android' | 'desktop' | 'daemon'

const DEVICE_INFO: Record<
  DeviceTab,
  {
    label: string
    endpoint: string
    headline: string
    description: string
    chips: string[]
  }
> = {
  android: {
    label: 'Android 앱',
    endpoint: 'Multi-IP · SQLite Offline',
    headline: '오프라인 재생과 동기화',
    description:
      '네트워크가 바뀌면 서버 주소를 자동으로 전환합니다. 음악에 맞춰 파형과 한글 발음 가사를 보여줍니다.',
    chips: ['33⅓ RPM 회전', '멀티 IP 페일오버', 'SQLite 오프라인'],
  },
  desktop: {
    label: 'Windows 앱',
    endpoint: 'Electron 35 · NSIS Setup',
    headline: 'Windows 플레이어',
    description:
      'PC에 저장한 곡과 서버의 음악을 한 앱에서 재생합니다. NSIS 설치 파일로 배포합니다.',
    chips: ['Electron 35', 'NSIS 인스톨러', '단일 REST 계약'],
  },
  daemon: {
    label: '원격 제어 데몬',
    endpoint: 'Port 8088 · GUI & Headless',
    headline: '휴대폰으로 서버 제어',
    description:
      '외출 중에도 앱에서 집 PC의 음악 서버를 켜고 끌 수 있습니다. 종료할 때 하위 프로세스도 정리합니다.',
    chips: ['원격 Start/Stop', 'Headless 자동실행', 'ShutdownHook'],
  },
}

const EQ_HEIGHTS = [0.42, 0.85, 0.58, 0.94, 0.48, 0.8, 0.36, 0.9, 0.64, 0.76]

export function MyMusicVisualPreview({ compact = false }: MyMusicVisualPreviewProps) {
  const [spinning, setSpinning] = useState(true)
  const [device, setDevice] = useState<DeviceTab>('android')

  const active = DEVICE_INFO[device]

  return (
    <div
      className={`music-player relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl bg-[#191816] text-[#F5F4F0] ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      }`}
    >
      {/* Top Bar: Device Switcher + Play/Pause */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white/[0.08] p-1"
          onClick={(e) => e.stopPropagation()}
        >
          {(
            [
              { id: 'android', label: 'Android', icon: Smartphone },
              { id: 'desktop', label: 'Windows', icon: Monitor },
              { id: 'daemon', label: '서버 데몬', icon: Server },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon
            const selected = device === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setDevice(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[14px] font-semibold transition ${
                  selected
                    ? 'bg-[#F5F4F0] text-[#151513]'
                    : 'text-[#D0CDC4] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setSpinning((prev) => !prev)
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.06] px-3.5 py-1.5 font-mono-tech text-[14px] font-medium text-[#EFECE4] transition hover:bg-white/[0.14]"
          aria-label="턴테이블 재생 토글"
        >
          {spinning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{spinning ? '33⅓ RPM' : 'PAUSED'}</span>
        </button>
      </div>

      {/* Center Platter + Active Device Description */}
      <div className={`${compact ? 'my-3 gap-4 sm:gap-5' : 'my-5 gap-5 sm:gap-6'} flex flex-col items-center sm:flex-row sm:items-center`}>
        <div className="relative flex shrink-0 items-center justify-center">
          <div className="absolute inset-[-8px] rounded-full border border-amber-400/25" />
          <img
            src="./assets/projects/my-music/icon.png"
            alt="My Music 턴테이블 레코드"
            className={`h-24 w-24 rounded-full border border-white/15 shadow-xl sm:h-28 sm:w-28 ${
              spinning ? 'animate-vinyl-spin' : ''
            }`}
          />
          <div className="pointer-events-none absolute h-3 w-3 rounded-full border border-amber-300/70 bg-[#191816]" />
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <div className="flex max-w-full items-center justify-center gap-1.5 font-mono-tech text-[14px] text-amber-300 sm:justify-start">
            <Radio className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{active.endpoint}</span>
          </div>
          <h4 className="mt-1.5 text-[18.5px] font-bold text-white">{active.headline}</h4>
          <p className="mt-2 text-[15px] leading-[1.68] text-[#D0CDC4]">
            {active.description}
          </p>

          <div
            className="mt-3.5 flex h-5 items-end justify-center gap-1 sm:justify-start"
            aria-hidden="true"
          >
            {EQ_HEIGHTS.map((height, idx) => (
              <span
                key={idx}
                className={`w-1.5 rounded-full bg-amber-400/85 ${
                  spinning ? 'animate-eq-bar' : 'opacity-35'
                }`}
                style={{
                  height: `${Math.round(height * 100)}%`,
                  animationDelay: `${idx * 95}ms`,
                  animationDuration: `${0.95 + (idx % 4) * 0.22}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Capabilities */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-2">
          {active.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-lg bg-white/[0.1] px-3 py-1 text-[14px] font-medium text-[#F5F4F0]"
            >
              {chip}
            </span>
          ))}
        </div>
        <span className="font-mono-tech text-[14px] text-[#B8B5AC]">
          Spring Boot 4.1 · Java 25
        </span>
      </div>
    </div>
  )
}
