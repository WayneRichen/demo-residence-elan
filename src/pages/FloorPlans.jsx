import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, animate, motion } from 'motion/react'
import { plans, totalArea, zones } from '../data/floorplans'
import FloorPlan from '../components/FloorPlan'
import { ArrowRight, Check } from '../components/Icons'
import { Reveal } from '../components/Motion'
import { ease } from '../lib/motion'
import { PageHero, ReserveCTA, SectionHeading } from '../components/Sections'

/** 數值變化時平滑滾動到新數字 */
function AnimatedNumber({ value, decimals = 1 }) {
  const [display, setDisplay] = useState(value)
  const prev = useRef(value)
  useEffect(() => {
    const controls = animate(prev.current, value, {
      duration: 0.9,
      ease,
      onUpdate: (v) => setDisplay(v),
    })
    prev.current = value
    return () => controls.stop()
  }, [value])
  return <>{display.toFixed(decimals)}</>
}

export default function FloorPlans() {
  const [active, setActive] = useState(1)
  const [hoverRoom, setHoverRoom] = useState(null)
  const plan = plans[active]
  const tabsRef = useRef(null)

  const select = (i) => {
    setActive(i)
    setHoverRoom(null)
  }

  return (
    <>
      <PageHero
        no="04"
        en="Floor Plans"
        title="格局介紹"
        image="dining"
        desc="2 房、3 房、4 房三種規劃，每一種格局都從生活動線出發，讓空間沒有一寸浪費。"
      />

      <section className="container-x py-24 md:py-32">
        <SectionHeading no="01" en="Residence Types" title="房型規劃" />

        {/* 房型切換 */}
        <Reveal delay={0.1}>
          <div ref={tabsRef} className="mt-14 grid grid-cols-3 border-b border-sand" role="tablist" aria-label="房型切換">
            {plans.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                onClick={() => select(i)}
                className="group relative pb-6 pt-2 text-left"
              >
                <span
                  className={`block text-2xl tracking-[0.2em] transition-colors duration-500 md:text-4xl ${
                    active === i ? 'text-graphite' : 'text-taupe group-hover:text-taupe-dark'
                  }`}
                >
                  {p.tab}
                </span>
                <span className="mt-2 hidden font-serif text-base italic text-taupe sm:block">
                  {p.en}・{totalArea(p.area)} 坪
                </span>
                {active === i && (
                  <motion.span layoutId="plan-tab" className="absolute -bottom-px left-0 h-[2px] w-full bg-champagne-deep" transition={{ duration: 0.6, ease }} />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 平面圖 */}
          <div className="lg:col-span-7">
            <div className="relative bg-linen p-4 md:p-10">
              <div className="mb-2 flex items-center justify-between text-xs tracking-[0.2em] text-taupe-dark">
                <span className="font-serif">{plan.name.split('｜')[0]}</span>
                <span>平面示意圖</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <FloorPlan plan={plan} active={hoverRoom} onHover={setHoverRoom} />
                </motion.div>
              </AnimatePresence>
              {/* 圖例 */}
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-sand pt-5">
                {Object.entries(zones).map(([k, z]) => (
                  <span key={k} className="flex items-center gap-2 text-xs tracking-[0.1em] text-taupe-dark">
                    <span className="h-3 w-3 border border-graphite/30" style={{ background: z.fill }} />
                    {z.label}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs leading-6 tracking-[0.08em] text-taupe">
              ※ 本圖為示意圖，非實際比例，實際格局與坪數以合約圖說為準。將滑鼠移至房間上可對照右側清單。
            </p>
          </div>

          {/* 資訊 */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease }}
              >
                <p className="font-serif text-lg italic text-champagne-deep">{plan.en}</p>
                <h3 className="mt-2 text-2xl tracking-[0.18em] text-graphite md:text-3xl">{plan.name}</h3>
                <p className="mt-4 text-sm tracking-[0.12em] text-taupe-dark">{plan.tagline}</p>

                <div className="mt-8 flex flex-wrap gap-3 text-xs tracking-[0.15em]">
                  <span className="bg-graphite px-4 py-2 text-ivory">{plan.layout}</span>
                  <span className="border border-sand px-4 py-2 text-graphite">{plan.floors}</span>
                  <span className="border border-sand px-4 py-2 text-graphite">規劃 {plan.units} 戶</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 坪數 */}
            <div className="mt-10 border-t border-graphite">
              {[
                ['室內坪數', plan.area.indoor],
                ['陽台坪數', plan.area.balcony],
                ['公設坪數', plan.area.common],
              ].map(([label, v]) => (
                <div key={label} className="flex items-baseline justify-between border-b border-sand py-4">
                  <span className="text-sm tracking-[0.2em] text-taupe-dark">{label}</span>
                  <span className="font-serif text-2xl text-graphite">
                    <AnimatedNumber value={v} />
                    <span className="ml-2 font-sans text-xs text-taupe">坪</span>
                  </span>
                </div>
              ))}
              <div className="flex items-baseline justify-between py-5">
                <span className="text-sm tracking-[0.2em] text-graphite">權狀總坪數</span>
                <span className="font-serif text-5xl font-light text-champagne-deep">
                  <AnimatedNumber value={totalArea(plan.area)} />
                  <span className="ml-2 font-sans text-sm text-taupe">坪</span>
                </span>
              </div>
            </div>

            {/* 特色 */}
            <AnimatePresence mode="wait">
              <motion.ul
                key={plan.id}
                className="mt-6 space-y-3"
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}
              >
                {plan.features.map((f) => (
                  <motion.li
                    key={f}
                    variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
                    transition={{ duration: 0.5, ease }}
                    className="flex items-center gap-4 text-[15px] tracking-[0.08em] text-graphite"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-champagne/25 text-champagne-deep">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {f}
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>

            {/* 空間清單（與平面圖連動） */}
            <div className="mt-10">
              <p className="eyebrow text-taupe">Rooms</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {plan.rooms.map((r, i) => (
                  <button
                    key={r.name + i}
                    type="button"
                    onMouseEnter={() => setHoverRoom(i)}
                    onMouseLeave={() => setHoverRoom(null)}
                    onFocus={() => setHoverRoom(i)}
                    onBlur={() => setHoverRoom(null)}
                    className={`border px-3 py-1.5 text-xs tracking-[0.15em] transition-colors duration-300 ${
                      hoverRoom === i
                        ? 'border-champagne-deep bg-champagne-light text-graphite'
                        : 'border-sand text-taupe-dark'
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
            </div>

            <Link to={`/contact?type=${encodeURIComponent(plan.tab)}`} className="btn-outline-dark group mt-12 w-full">
              預約參觀 {plan.tab} 樣品屋
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 房型比較表 */}
      <section className="bg-linen py-24 md:py-32">
        <div className="container-x">
          <SectionHeading no="02" en="Comparison" title="房型比較" />
          <Reveal delay={0.1} className="mt-14 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-graphite text-xs tracking-[0.25em] text-taupe-dark">
                  {['房型', '格局', '室內坪數', '權狀總坪數', '樓層', '戶數'].map((h) => (
                    <th key={h} className="py-4 font-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans.map((p, i) => (
                  <tr
                    key={p.id}
                    onClick={() => {
                      select(i)
                      window.scrollTo({ top: tabsRef.current.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' })
                    }}
                    className={`cursor-pointer border-b border-sand transition-colors duration-300 hover:bg-ivory ${
                      active === i ? 'bg-ivory' : ''
                    }`}
                  >
                    <td className="py-6 pr-4">
                      <span className="text-lg tracking-[0.15em] text-graphite">{p.tab}</span>
                      <span className="ml-3 font-serif italic text-taupe">{p.en}</span>
                    </td>
                    <td className="py-6 text-sm tracking-[0.1em] text-taupe-dark">{p.layout}</td>
                    <td className="py-6 font-serif text-xl">{p.area.indoor}</td>
                    <td className="py-6 font-serif text-xl text-champagne-deep">{totalArea(p.area)}</td>
                    <td className="py-6 font-serif text-lg text-taupe-dark">{p.floors}</td>
                    <td className="py-6 font-serif text-lg">{p.units}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <ReserveCTA image="living-1" />
    </>
  )
}
