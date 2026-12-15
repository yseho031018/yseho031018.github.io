import { memo } from 'react'
import type { ProjectSlug } from '../data/projects'

const contourLines = Array.from({ length: 72 }, (_, i) => {
  const r = i * 5.3
  const points = Array.from({ length: 180 }, (_, n) => {
    const a = n * Math.PI / 90
    const wave = 1 + 0.17 * Math.sin(a * 3 + r / 90) + 0.085 * Math.cos(a * 5 - r / 65) + 0.033 * Math.sin(a * 9 + r / 45)
    const x = 101 + r * Math.cos(a) * wave
    const y = 276 + r * Math.sin(a) * wave * 1.42 - (x - 101) * .45
    return x.toFixed(1) + ',' + y.toFixed(1)
  })
  return <polygon key={i} points={points.join(' ')} strokeWidth={i % 5 ? .85 : 1.7} opacity={i % 5 ? .72 : .94} />
})

function Contours() {
  return (
    <>
      <rect width="300" height="420" fill="#0c403c" />
      <g fill="none" stroke="#ddd7b1">
        {contourLines}
      </g>
      <circle cx="203" cy="110" r="42" fill="#e14b27" />
      <path d="M102 276L203 110" stroke="#fff7da" strokeWidth="1.8" strokeDasharray="5 5" />
      <circle cx="102" cy="276" r="9" fill="#fff7da" />
      <circle cx="102" cy="276" r="4" fill="#163d39" />
      <path d="M193 110h20m-10-10v20" stroke="#fff7da" strokeWidth="2" />
    </>
  )
}

function Staircase() {
  return (
    <>
      <rect width="300" height="420" fill="#233d85" />
      <path d="M0 143L214 28V361H0Z" fill="#d5c29f" />
      <path d="M214 28L300 75V420H214Z" fill="#0d2251" />
      <path d="M36 312V194C36 92 163 42 163 135V260Z" fill="#101e44" />
      <path d="M60 312V210C60 143 121 97 156 108Q163 119 163 135V260Z" fill="#355ab1" />
      <circle cx="113" cy="168" r="25" fill="#f8ebcb" />
      <path d="M0 186L107 246V420H0Z" fill="#e9ddbd" />
      <path d="M0 245L98 299V420H0Z" fill="#152a59" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`translate(${84 + 16 * i},${202 + 18 * i})`}>
          <path d="M0 0l60-32 16 9-60 32z" fill="#fff1cd" />
          <path d="M16 9l60-32v9L16 18z" fill="#ad946e" />
          <path d="M0 0l16 9v235H0Z" fill="#12244c" />
        </g>
      ))}
      <path d="M0 417L173 327V420H0Z" fill="#3a5bad" />
      <path d="M173 327L300 397V420H173Z" fill="#061633" />
    </>
  )
}

function Record() {
  return (
    <>
      <rect width="300" height="420" fill="#c54a28" />
      <path d="M0 78L300 0V420H0Z" fill="#db572c" />
      <g transform="translate(87 247)">
        <circle r="193" fill="#161616" />
        {Array.from({ length: 57 }, (_, i) => (
          <circle key={i} r={62 + i * 2.25} fill="none" stroke="#f5dcaf"
            strokeWidth={i % 14 ? .55 : 1.5} opacity={i % 14 ? .48 : .9} />
        ))}
        <path d="M0 0L-16-192A193 193 0 0 1 82-174ZM0 0L16 192A193 193 0 0 1-82 174Z" fill="#eee4c8" opacity=".08" />
        <circle r="56" fill="#efddb1" />
        <circle r="34" fill="none" stroke="#a33c22" />
        <circle r="7" fill="#191816" />
      </g>
      <g transform="rotate(14 260 58)">
        <circle cx="260" cy="58" r="29" fill="#171717" />
        <circle cx="260" cy="58" r="20" fill="#ebd7b1" />
        <path d="M260 44V241L228 280" stroke="#171717" strokeWidth="13" fill="none" />
        <path d="M260 44V241L228 280" stroke="#f6ebcd" strokeWidth="7" fill="none" />
        <path d="M238 251l21 17-29 36-21-17Z" fill="#ebd7b1" />
        <path d="M215 286l21 17-6 7-21-17Z" fill="#ba4025" />
      </g>
    </>
  )
}

export const ExhibitionPrint = memo(function ExhibitionPrint({ slug }: { slug: ProjectSlug }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 300 420" className="art-print">
      {slug === 'lost-quest' ? <Contours /> : slug === 'codingedu' ? <Staircase /> : <Record />}
    </svg>
  )
})

