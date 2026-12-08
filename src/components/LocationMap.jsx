import { AnimatePresence, motion } from 'motion/react'
import { catColors, greens, pois, roads, site } from '../data/location'


/** 風格化 SVG 地段地圖（示意，非實際比例） */
export default function LocationMap({ activeCat, activePoi, onPoiHover }) {
  return (
    <svg viewBox="0 0 800 600" className="h-auto w-full" role="img" aria-label="ÉLAN RESIDENCE 周邊地段示意圖">
      <defs>
        <pattern id="blocks" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#ece6dc" />
          <rect x="4" y="4" width="32" height="32" fill="#e6dfd3" rx="1" />
        </pattern>
        <radialGradient id="glow">
          <stop offset="0%" stopColor="#c9ae7c" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#c9ae7c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 街廓底紋 */}
      <rect width="800" height="600" fill="url(#blocks)" />

      {/* 綠地 */}
      {greens.map((g) => (
        <g key={g.name}>
          <rect x={g.x} y={g.y} width={g.w} height={g.h} fill="#d5dac4" stroke="#b9c1a4" strokeWidth="1" />
          {Array.from({ length: 14 }).map((_, i) => (
            <circle
              key={i}
              cx={g.x + 12 + ((i * 37) % (g.w - 20))}
              cy={g.y + 14 + ((i * 23) % (g.h - 24))}
              r={4 + (i % 3)}
              fill="#b9c3a0"
              opacity="0.7"
            />
          ))}
        </g>
      ))}

      {/* 道路 */}
      {roads.map((r) => (
        <g key={r.name}>
          <path d={r.d} stroke="#f8f5ef" strokeWidth={r.w} fill="none" />
          {r.boulevard && <path d={r.d} stroke="#c5ccb0" strokeWidth={r.w * 0.3} fill="none" strokeDasharray="3 5" />}
          <text
            x={r.lx}
            y={r.ly}
            fontSize="11"
            fill="#6f675d"
            letterSpacing="3"
            transform={r.vertical ? `rotate(90 ${r.lx} ${r.ly})` : undefined}
          >
            {r.name}
          </text>
        </g>
      ))}

      {/* 距離環 */}
      {[
        { r: 130, label: '500m' },
        { r: 260, label: '1km' },
      ].map((c) => (
        <g key={c.label} pointerEvents="none">
          <circle cx={site.x} cy={site.y} r={c.r} fill="none" stroke="#9a7d4b" strokeWidth="0.8" strokeDasharray="2 5" opacity="0.6" />
          <rect x={site.x - 18} y={site.y - c.r - 8} width="36" height="16" fill="#f6f2eb" />
          <text x={site.x} y={site.y - c.r + 4} textAnchor="middle" fontSize="10" fill="#9a7d4b" style={{ fontFamily: 'var(--font-serif)' }} letterSpacing="1">
            {c.label}
          </text>
        </g>
      ))}

      {/* 生活機能點位 */}
      {pois.map((p, i) => {
        const dim = activeCat && activeCat !== p.cat
        const hot = activePoi === i
        return (
          <g
            key={p.name}
            onMouseEnter={() => onPoiHover?.(i)}
            onMouseLeave={() => onPoiHover?.(null)}
            style={{ opacity: dim ? 0.18 : 1, transition: 'opacity 0.5s ease' }}
            className="cursor-pointer"
          >
            <circle cx={p.x} cy={p.y} r={hot ? 11 : 8} fill="#f6f2eb" stroke={catColors[p.cat]} strokeWidth="1.5" style={{ transition: 'r 0.3s' }} />
            <circle cx={p.x} cy={p.y} r={hot ? 5 : 3.5} fill={catColors[p.cat]} style={{ transition: 'r 0.3s' }} />
          </g>
        )
      })}

      {/* 基地 */}
      <g pointerEvents="none">
        <circle cx={site.x} cy={site.y} r="60" fill="url(#glow)" />
        <circle cx={site.x} cy={site.y} r="14" fill="#c9ae7c" className="animate-pulse-ring" />
        <circle cx={site.x} cy={site.y} r="10" fill="#1e1d1b" stroke="#c9ae7c" strokeWidth="2" />
        <circle cx={site.x} cy={site.y} r="3" fill="#c9ae7c" />
        <g transform={`translate(${site.x - 78} ${site.y - 52})`}>
          <rect width="156" height="30" fill="#1e1d1b" />
          <text x="78" y="20" textAnchor="middle" fontSize="13" fill="#e5d6b8" letterSpacing="3.5" style={{ fontFamily: 'var(--font-serif)' }}>
            ÉLAN RESIDENCE
          </text>
          <path d="M72 30 L78 37 L84 30 Z" fill="#1e1d1b" />
        </g>
      </g>

      {/* 點位提示框 */}
      <AnimatePresence>
        {activePoi !== null && activePoi !== undefined && (
          <PoiTooltip key={activePoi} poi={pois[activePoi]} />
        )}
      </AnimatePresence>
    </svg>
  )
}

function PoiTooltip({ poi }) {
  const w = Math.max(poi.name.length * 14 + 28, 120)
  const left = Math.min(Math.max(poi.x - w / 2, 6), 800 - w - 6)
  const above = poi.y > 80
  const top = above ? poi.y - 64 : poi.y + 16
  return (
    <motion.g
      initial={{ opacity: 0, y: above ? 6 : -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      pointerEvents="none"
    >
      <rect x={left} y={top} width={w} height="48" fill="#f6f2eb" stroke={catColors[poi.cat]} strokeWidth="1" />
      <text x={left + 14} y={top + 20} fontSize="13" fill="#1e1d1b" letterSpacing="1.5">
        {poi.name}
      </text>
      <text x={left + 14} y={top + 38} fontSize="10.5" fill="#6f675d" letterSpacing="1">
        {poi.time}・{poi.note}
      </text>
    </motion.g>
  )
}
