import { Children, useState, type ReactNode } from 'react'

// Keep interactive demos mounted when switching panels on smaller screens.
export function RoomPanels({ labels, children, className = '' }: {
  labels: string[]
  children: ReactNode
  className?: string
}) {
  const [selected, select] = useState(0)
  return (
    <div className={'room-panels ' + className}>
      <div className="panel-switch" role="group" aria-label="전시 내용">
        {labels.map((label, i) => (
          <button key={label} aria-pressed={selected === i} onClick={() => select(i)}>{label}</button>
        ))}
      </div>
      {Children.map(children, (child, i) => (
        <div className="room-panel" data-selected={i === selected}>{child}</div>
      ))}
    </div>
  )
}

export function CardPages({ children, columns }: { children: ReactNode; columns: number }) {
  const items = Children.toArray(children)
  const [start, setStart] = useState(0)
  const [count, setCount] = useState(columns)
  const page = Math.floor(Math.min(start, items.length - 1) / count)
  const pages = Math.ceil(items.length / count)
  return (
    <div className="card-pages" ref={node => {
      if (!node) return
      const observer = new ResizeObserver(([entry]) => {
        setCount(Math.min(columns, Math.max(1, Math.floor((entry.contentRect.width + 12) / 284))))
      })
      observer.observe(node)
      return () => observer.disconnect()
    }}>
      <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(' + count + ', minmax(0,1fr))' }}>
        {items.slice(page * count, (page + 1) * count)}
      </div>
      {pages > 1 && (
        <div className="card-controls" role="group" aria-label="카드 페이지">
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} aria-label={`${i + 1}페이지`} aria-current={page === i ? 'page' : undefined}
              onClick={() => setStart(i * count)}>{i + 1}</button>
          ))}
        </div>
      )}
    </div>
  )
}
