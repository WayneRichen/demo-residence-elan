import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { catColors, categories, highlights, pois } from '../data/location'
import LocationMap from '../components/LocationMap'
import { Reveal, Stagger, StaggerItem } from '../components/Motion'
import { ease } from '../lib/motion'
import { PageHero, ReserveCTA, SectionHeading } from '../components/Sections'

const catDesc = {
  transport: '步行可達板南線、文湖線與淡水信義線，建國高架與市民大道串聯全台北。',
  school: '仁愛國小、懷生國中學區，鄰近師大附中與臺灣大學，文教氛圍濃厚。',
  park: '仁愛路林蔭大道近在門前，大安森林公園與國父紀念館是日常的後花園。',
  shopping: '東區百貨、敦南書店與安和路餐飲聚落，滿足精緻生活的每一種需求。',
}

export default function Location() {
  return (
    <>
      <PageHero
        no="05"
        en="Location"
        title="地段介紹"
        image="location-taipei"
        desc="大安區仁愛路四段，台北最具代表性的林蔭大道。交通、學區、綠意與商圈，一次到位。"
      />
      <Highlights />
      <MapSection />
      <Guide />
      <ReserveCTA image="living-1" />
    </>
  )
}

function Highlights() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <SectionHeading
          className="lg:col-span-6"
          no="01"
          en="The Address"
          title="仁愛路上的從容"
          desc="仁愛路是台北最早規劃的林蔭大道，四排樟樹與榕樹構成的綠帶，讓城市在這裡放慢了腳步。ÉLAN 位於仁愛路四段與敦化南路交會處附近，坐擁兩條林蔭大道的雙重綠意。"
        />
        <Stagger className="grid grid-cols-2 gap-px self-end bg-sand lg:col-span-5 lg:col-start-8">
          {highlights.map((h) => (
            <StaggerItem key={h.label} className="bg-ivory p-6 md:p-8">
              <p className="font-serif text-5xl font-light text-graphite md:text-6xl">
                {h.value}
                <span className="ml-1 font-sans text-base text-champagne-deep">{h.unit}</span>
              </p>
              <p className="mt-3 text-xs leading-6 tracking-[0.2em] text-taupe-dark">{h.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function MapSection() {
  const [cat, setCat] = useState(null)
  const [poi, setPoi] = useState(null)
  const list = pois.map((p, i) => ({ ...p, i })).filter((p) => !cat || p.cat === cat)

  return (
    <section className="bg-linen py-24 md:py-32">
      <div className="container-x">
        <SectionHeading no="02" en="Neighborhood Map" title="建案地圖" desc="選擇分類或將滑鼠移到地點上，查看與基地的距離。" />

        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="生活機能分類">
          {[{ id: null, label: '全部' }, ...categories].map((c) => (
            <button
              key={c.label}
              type="button"
              role="tab"
              aria-selected={cat === c.id}
              onClick={() => setCat(c.id)}
              className={`relative flex items-center gap-2 px-5 py-2.5 text-sm tracking-[0.2em] transition-colors duration-300 ${
                cat === c.id ? 'text-ivory' : 'text-taupe-dark hover:text-graphite'
              }`}
            >
              {cat === c.id && <motion.span layoutId="map-tab" className="absolute inset-0 bg-graphite" transition={{ duration: 0.5, ease }} />}
              {c.id && <span className="relative h-2 w-2 rounded-full" style={{ background: catColors[c.id] }} />}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="overflow-hidden border border-sand bg-ivory">
              <LocationMap activeCat={cat} activePoi={poi} onPoiHover={setPoi} />
            </div>
            <p className="mt-3 text-xs tracking-[0.1em] text-taupe">※ 地圖為示意圖，非實際比例；步行與車程時間僅供參考。</p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4">
            <ul className="max-h-[540px] overflow-y-auto border-t border-graphite">
              <AnimatePresence initial={false}>
                {list.map((p) => (
                  <motion.li
                    key={p.name}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onMouseEnter={() => setPoi(p.i)}
                    onMouseLeave={() => setPoi(null)}
                    className={`flex cursor-default items-center gap-4 border-b border-sand px-2 py-4 transition-colors duration-300 ${
                      poi === p.i ? 'bg-ivory' : ''
                    }`}
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: catColors[p.cat] }} />
                    <span className="flex-1">
                      <span className="block text-sm tracking-[0.12em] text-graphite">{p.name}</span>
                      <span className="mt-0.5 block text-xs tracking-[0.08em] text-taupe">{p.note}</span>
                    </span>
                    <span className="font-serif text-sm text-champagne-deep">{p.time}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Guide() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading no="03" en="Living Guide" title="生活機能" />
      </div>
      <Stagger className="container-x mt-16 grid gap-px bg-sand md:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => (
          <StaggerItem key={c.id} className="bg-ivory">
            <div className="h-full py-8 md:p-8">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-sm text-champagne-deep">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-serif text-base italic text-taupe">{c.en}</span>
              </div>
              <h3 className="mt-5 flex items-center gap-3 text-xl tracking-[0.25em] text-graphite">
                <span className="h-2 w-2 rounded-full" style={{ background: catColors[c.id] }} />
                {c.title}
              </h3>
              <p className="mt-4 text-sm leading-7 tracking-[0.05em] text-taupe-dark">{catDesc[c.id]}</p>
              <ul className="mt-6 space-y-3 border-t border-sand pt-5">
                {pois
                  .filter((p) => p.cat === c.id)
                  .map((p) => (
                    <li key={p.name} className="flex justify-between gap-4 text-sm tracking-[0.06em]">
                      <span className="text-graphite">{p.name}</span>
                      <span className="shrink-0 font-serif text-champagne-deep">{p.time}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
