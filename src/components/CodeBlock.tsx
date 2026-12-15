import { useState } from 'react'
import { Check, Copy, FileCode2 } from 'lucide-react'

interface CodeBlockProps {
  filePath: string
  code: string
  accentHex: string
}

interface Token {
  type: 'plain' | 'comment' | 'string' | 'keyword' | 'annotation' | 'number' | 'tag'
  value: string
}

const JAVA_KEYWORDS = new Set([
  'public',
  'private',
  'protected',
  'static',
  'final',
  'class',
  'record',
  'interface',
  'return',
  'if',
  'else',
  'for',
  'new',
  'try',
  'catch',
  'finally',
  'throw',
  'throws',
  'boolean',
  'int',
  'long',
  'byte',
  'void',
  'null',
  'true',
  'false',
  'this',
])

function tokenizeLine(line: string, isXml: boolean): Token[] {
  const tokens: Token[] = []
  let i = 0

  while (i < line.length) {
    if (!isXml && (line.startsWith('//', i) || line.startsWith('/*', i) || line.startsWith('/**', i))) {
      tokens.push({ type: 'comment', value: line.slice(i) })
      break
    }
    if (isXml && line.startsWith('<!--', i)) {
      const end = line.indexOf('-->', i)
      const slice = end === -1 ? line.slice(i) : line.slice(i, end + 3)
      tokens.push({ type: 'comment', value: slice })
      i += slice.length
      continue
    }

    if (line[i] === '"') {
      let j = i + 1
      while (j < line.length && (line[j] !== '"' || line[j - 1] === '\\')) {
        j++
      }
      const slice = line.slice(i, Math.min(j + 1, line.length))
      tokens.push({ type: 'string', value: slice })
      i += slice.length
      continue
    }

    if (isXml && line[i] === '<') {
      const end = line.indexOf('>', i)
      if (end !== -1) {
        tokens.push({ type: 'tag', value: line.slice(i, end + 1) })
        i = end + 1
        continue
      }
    }

    if (!isXml && line[i] === '@') {
      let j = i + 1
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++
      tokens.push({ type: 'annotation', value: line.slice(i, j) })
      i = j
      continue
    }

    if (!isXml && /[A-Za-z_]/.test(line[i])) {
      let j = i + 1
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++
      const word = line.slice(i, j)
      tokens.push({
        type: JAVA_KEYWORDS.has(word) ? 'keyword' : 'plain',
        value: word,
      })
      i = j
      continue
    }

    if (!isXml && /[0-9]/.test(line[i])) {
      let j = i + 1
      while (j < line.length && /[0-9a-fA-Fx_L]/.test(line[j])) j++
      tokens.push({ type: 'number', value: line.slice(i, j) })
      i = j
      continue
    }

    const prev = tokens[tokens.length - 1]
    if (prev && prev.type === 'plain') {
      prev.value += line[i]
    } else {
      tokens.push({ type: 'plain', value: line[i] })
    }
    i++
  }

  return tokens
}

const TOKEN_CLASSES: Record<Token['type'], string> = {
  plain: 'text-[#F2F0EA]',
  comment: 'text-[#9B988F] italic',
  string: 'text-[#7DD3A8]',
  keyword: 'text-[#A5B4FC] font-medium',
  annotation: 'text-[#FCD34D]',
  number: 'text-[#7DD3FC]',
  tag: 'text-[#7DD3FC]',
}

export function CodeBlock({ filePath, code, accentHex }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const isXml = filePath.endsWith('.xml')
  const lines = code.trimEnd().split('\n')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-black/15 bg-[#191816] text-[#F5F4F0] dark:border-white/10">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <div className="flex min-w-0 items-center gap-2 font-mono-tech text-[13.5px] text-[#D0CDC4]">
          <FileCode2 className="h-4 w-4 shrink-0" style={{ color: accentHex }} />
          <span className="truncate">{filePath}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/18 bg-white/[0.06] px-3 py-1 text-[13px] font-semibold text-[#F5F4F0] transition hover:bg-white/[0.14]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>복사됨</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>복사</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-5 font-mono-tech text-[14px] leading-[1.75]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/[0.03]">
                <td className="w-9 select-none pr-4 text-right align-top text-[12.5px] text-[#7D7A72]">
                  {idx + 1}
                </td>
                <td className="whitespace-pre align-top">
                  {line.length === 0
                    ? ' '
                    : tokenizeLine(line, isXml).map((tok, tokIdx) => (
                        <span key={tokIdx} className={TOKEN_CLASSES[tok.type]}>
                          {tok.value}
                        </span>
                      ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
