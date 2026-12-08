import { motion } from 'motion/react'
import { zones } from '../data/floorplans'

const PAD = 50

/** 以房間矩形資料繪製平面格局圖（SVG） */
export default function FloorPlan({ plan, active, onHover }) {
  const [w, h] = plan.size
  const vw = w + PAD * 2
  const vh = h + PAD * 2 + 30

  return (
    <svg
      viewBox={`0 0 ${vw} ${vh}`}
      className="h-auto w-full"
      role="img"
      aria-label={`${plan.name} 平面格局示意圖`}
    >
      <defs>
        <pattern id={`hatch-${plan.id}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#9a7d4b" strokeWidth="0.6" opacity="0.35" />
        </pattern>
      </defs>

      <g transform={`translate(${PAD} ${PAD})`}>
        {/* 房間 */}
        {plan.rooms.map((room, i) => {
          const [x, y, rw, rh] = room.r
          const isActive = active === i
          const small = rw < 100 || rh < 80
          return (
            <motion.g
              key={room.name + i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.05 }}
              onMouseEnter={() => onHover?.(i)}
              onMouseLeave={() => onHover?.(null)}
              className="cursor-pointer"
            >
              <rect
                x={x}
                y={y}
                width={rw}
                height={rh}
                fill={isActive ? '#e5d6b8' : zones[room.zone].fill}
                stroke="#1e1d1b"
                strokeWidth="1.5"
                style={{ transition: 'fill 0.35s ease' }}
              />
              {room.zone === 'outdoor' && <rect x={x} y={y} width={rw} height={rh} fill={`url(#hatch-${plan.id})`} />}
              {room.zone !== 'outdoor' && (
                <>
                  <text
                    x={x + rw / 2}
                    y={y + rh / 2 - (small ? 0 : 4)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={small ? 11 : 14}
                    fill="#1e1d1b"
                    letterSpacing="2"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {room.name}
                  </text>
                  {!small && (
                    <text
                      x={x + rw / 2}
                      y={y + rh / 2 + 16}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#6f675d"
                      fontStyle="italic"
                      letterSpacing="1.5"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {room.en.toUpperCase()}
                    </text>
                  )}
                </>
              )}
              {room.zone === 'outdoor' && (
                <text
                  x={x + rw / 2}
                  y={y + rh / 2 + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="11"
                  fill="#4a3a2e"
                  letterSpacing="3"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {room.name}
                </text>
              )}
            </motion.g>
          )
        })}

        {/* 外牆 */}
        <motion.rect
          x="0"
          y="0"
          width={w}
          height={h}
          fill="none"
          stroke="#1e1d1b"
          strokeWidth="6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          pointerEvents="none"
        />

        {/* 採光面：落地窗標示 */}
        {plan.rooms
          .filter((r) => r.r[1] === 0)
          .map((r, i) => (
            <g key={`win-${i}`} pointerEvents="none">
              <line x1={r.r[0] + 16} x2={r.r[0] + r.r[2] - 16} y1="-1.5" y2="-1.5" stroke="#f6f2eb" strokeWidth="4" />
              <line x1={r.r[0] + 16} x2={r.r[0] + r.r[2] - 16} y1="-3" y2="-3" stroke="#1e1d1b" strokeWidth="0.8" />
              <line x1={r.r[0] + 16} x2={r.r[0] + r.r[2] - 16} y1="0" y2="0" stroke="#1e1d1b" strokeWidth="0.8" />
            </g>
          ))}

        {/* 入口 */}
        <g transform={`translate(${plan.entry.x} ${plan.entry.y})`} pointerEvents="none">
          <line x1="-20" x2="20" y1="0" y2="0" stroke="#f6f2eb" strokeWidth="8" />
          <path d="M0 30 V8 M-6 14 L0 8 L6 14" stroke="#9a7d4b" strokeWidth="1.5" fill="none" />
          <text x="0" y="46" textAnchor="middle" fontSize="10" fill="#9a7d4b" letterSpacing="3">
            入口
          </text>
        </g>

        {/* 指北針 */}
        <g transform={`translate(${w + 24} -18)`} pointerEvents="none">
          <circle r="12" fill="none" stroke="#a39a8d" strokeWidth="0.8" />
          <path d="M0 -9 L4 5 L0 2 L-4 5 Z" fill="#1e1d1b" />
          <text y="-17" textAnchor="middle" fontSize="9" fill="#6f675d" style={{ fontFamily: 'var(--font-serif)' }}>
            N
          </text>
        </g>
      </g>
    </svg>
  )
}
