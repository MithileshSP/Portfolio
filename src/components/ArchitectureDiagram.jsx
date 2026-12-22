import { useState } from "react"
import useReveal from "../hooks/useReveal"

// Interactive box-and-arrow system diagram renderer.
// Hover any node to highlight its data path with animated packet flow and inspect its role.
export default function ArchitectureDiagram({ nodes, edges, caption }) {
  const boxW = 148
  const boxH = 56
  const gapX = 56
  const padTop = 10
  const hasArc = edges.some(([from, to]) => {
    const idxFrom = nodes.findIndex((n) => n.id === from)
    const idxTo = nodes.findIndex((n) => n.id === to)
    return idxTo - idxFrom > 1
  })
  const svgH = hasArc ? boxH + 54 : boxH + 20
  const totalW = nodes.length * boxW + (nodes.length - 1) * gapX
  const cx = (i) => i * (boxW + gapX) + boxW / 2
  const cy = boxH / 2 + padTop

  const idIndex = Object.fromEntries(nodes.map((n, i) => [n.id, i]))
  const [ref, inView] = useReveal(0.2)
  const [activeId, setActiveId] = useState(null)

  const activeNode = activeId ? nodes.find((n) => n.id === activeId) : null
  const isEdgeConnected = (from, to) => activeId && (from === activeId || to === activeId)
  const isNodeConnected = (id) => {
    if (!activeId) return false
    if (id === activeId) return true
    return edges.some(([f, t]) => (f === activeId && t === id) || (t === activeId && f === id))
  }

  return (
    <div ref={ref} className="w-full">
      <div className="overflow-x-auto pb-2">
        <svg
          viewBox={`0 0 ${totalW} ${svgH}`}
          width={totalW}
          height={svgH}
          className="min-w-full"
          style={{ minWidth: totalW }}
        >
          {edges.map(([from, to], i) => {
            const iFrom = idIndex[from]
            const iTo = idIndex[to]
            if (iFrom === undefined || iTo === undefined || iTo <= iFrom) return null
            const delay = 0.2 + iFrom * 0.12
            const connected = isEdgeConnected(from, to)
            const dimmed = activeId && !connected

            // Non-adjacent edge renders cleanly as a curved arc underneath the nodes
            if (iTo - iFrom > 1) {
              const sx = cx(iFrom)
              const ex = cx(iTo)
              const sy = padTop + boxH
              const arcY = sy + 32
              return (
                <g
                  key={i}
                  style={{
                    opacity: inView ? (dimmed ? 0.2 : 1) : 0,
                    transition: `opacity 0.25s ease ${inView ? 0 : delay}s`,
                  }}
                >
                  <path
                    d={`M ${sx} ${sy} C ${sx} ${arcY}, ${ex} ${arcY}, ${ex} ${sy}`}
                    fill="none"
                    stroke={connected ? "#5EEAD4" : "#2C6B63"}
                    strokeWidth={connected ? "2" : "1.5"}
                    className={connected ? "edge-flow" : ""}
                    strokeDasharray={connected ? "4 3" : "4 3"}
                  />
                  <polygon
                    points={`${ex},${sy + 1} ${ex - 4},${sy + 8} ${ex + 4},${sy + 8}`}
                    fill="#5EEAD4"
                  />
                </g>
              )
            }

            const x1 = cx(iFrom) + boxW / 2
            const x2 = cx(iTo) - boxW / 2
            return (
              <g
                key={i}
                style={{
                  opacity: inView ? (dimmed ? 0.2 : 1) : 0,
                  transition: `opacity 0.25s ease ${inView ? 0 : delay}s`,
                }}
              >
                <line
                  x1={x1}
                  y1={cy}
                  x2={x2}
                  y2={cy}
                  stroke={connected ? "#5EEAD4" : "#2C6B63"}
                  strokeWidth={connected ? "2" : "1.5"}
                  strokeDasharray="4 3"
                  className={connected ? "edge-flow" : ""}
                  style={{
                    transform: inView ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: `${x1}px ${cy}px`,
                    transition: `transform 0.45s ease-out ${delay}s`,
                  }}
                />
                <polygon
                  points={`${x2},${cy} ${x2 - 7},${cy - 4} ${x2 - 7},${cy + 4}`}
                  fill="#5EEAD4"
                />
              </g>
            )
          })}

          {nodes.map((n, i) => {
            const highlighted = activeId === n.id
            const connected = isNodeConnected(n.id)
            const dimmed = activeId && !connected

            return (
              <g
                key={n.id}
                onMouseEnter={() => setActiveId(n.id)}
                onMouseLeave={() => setActiveId(null)}
                transform={`translate(${cx(i) - boxW / 2}, ${inView ? padTop : padTop + 8})`}
                className="cursor-pointer"
                style={{
                  opacity: inView ? (dimmed ? 0.35 : 1) : 0,
                  transition: `opacity 0.25s ease ${inView ? 0 : i * 0.1}s, transform 0.4s ease-out ${i * 0.08}s`,
                }}
              >
                <rect
                  width={boxW}
                  height={boxH}
                  rx="7"
                  fill={highlighted ? "#1A2233" : "#151B29"}
                  stroke={highlighted ? "#5EEAD4" : connected ? "#2C6B63" : "#232B3B"}
                  strokeWidth={highlighted ? "1.5" : "1"}
                />
                <rect
                  width={boxW}
                  height="3"
                  rx="1.5"
                  fill="#5EEAD4"
                  opacity={highlighted ? "1" : "0.65"}
                />
                <text
                  x={boxW / 2}
                  y={boxH / 2 - 2}
                  textAnchor="middle"
                  fill={highlighted ? "#5EEAD4" : "#E4E9F2"}
                  fontSize="12"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {n.label}
                </text>
                <text
                  x={boxW / 2}
                  y={boxH / 2 + 15}
                  textAnchor="middle"
                  fill="#8B95A9"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {n.sub}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <p className="text-text-faint">
          {activeNode ? (
            <>
              <span className="text-signal">{activeNode.label}</span>
              <span className="mx-1.5 text-text-faint">—</span>
              <span className="text-text-dim">{activeNode.sub}</span>
            </>
          ) : (
            caption && `// ${caption}`
          )}
        </p>
        <span className="text-[10.5px] text-text-faint">Hover a node to trace flow</span>
      </div>
    </div>
  )
}
