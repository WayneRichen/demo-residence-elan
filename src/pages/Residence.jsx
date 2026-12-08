import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { img } from '../data/project'
import { equipment, gallery, galleryCategories, spaces } from '../data/residence'
import Lightbox from '../components/Lightbox'
import { Expand } from '../components/Icons'
import { LineGrow, Reveal, Stagger, StaggerItem } from '../components/Motion'
import { ease } from '../lib/motion'
import { PageHero, ReserveCTA, SectionHeading } from '../components/Sections'

export default function Residence() {
  // 燈箱狀態：顯示哪一組圖片、第幾張
  const [box, setBox] = useState({ items: gallery, index: null })
  const openAt = (items, imgName) => setBox({ items, index: items.findIndex((g) => g.img === imgName) })

  return (
    <>
      <PageHero
        no="03"
        en="Residence"
        title="住宅空間"
        image="living-1"
        desc="以 3.6 米樓高與大面落地窗為基礎，讓光線與尺度成為空間裡最好的設計。"
      />
      <Intro onOpen={(name) => openAt(gallery, name)} />
      <Spaces onOpen={(name) => openAt(gallery, name)} />
      <Gallery onOpen={openAt} />
      <Equipment />
      <ReserveCTA image="bedroom-2" />
      <Lightbox
        items={box.items}
        index={box.index === -1 ? null : box.index}
        onClose={() => setBox((b) => ({ ...b, index: null }))}
        onChange={(i) => setBox((b) => ({ ...b, index: i }))}
      />
    </>
  )
}

/** 可點擊開啟燈箱的大圖 */
function ZoomImage({ name, alt, className = '', onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(name)}
      className={`group relative block w-full overflow-hidden text-left ${className}`}
      aria-label={`放大檢視：${alt}`}
    >
      <motion.img
        src={img(name)}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        initial={{ scale: 1.2, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.6, ease }}
      />
      <span className="absolute inset-0 bg-graphite/0 transition-colors duration-700 group-hover:bg-graphite/25" />
      <span className="absolute bottom-5 right-5 flex items-center gap-3 bg-ivory/90 px-4 py-2.5 text-xs tracking-[0.2em] text-graphite opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0 max-md:opacity-100">
        <Expand className="h-3.5 w-3.5" />
        瀏覽 Gallery
      </span>
    </button>
  )
}

function Intro({ onOpen }) {
  return (
    <section className="py-28 md:py-40">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <SectionHeading className="lg:col-span-6" no="01" en="Interior Design" title="室內設計" />
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8 lg:pt-16">
          <p className="text-[15px] leading-9 tracking-[0.06em] text-taupe-dark">
            室內設計由境研空間設計團隊操刀，延續建築的沉穩語彙：以米白、暖灰為基底，搭配胡桃木與青銅細節，創造溫暖而不喧鬧的居家氛圍。
          </p>
          <p className="mt-6 text-[15px] leading-9 tracking-[0.06em] text-taupe-dark">
            我們刻意保留「留白」，讓每一戶都能以自己的家具、藝術品與生活習慣，完成屬於自己的家。
          </p>
        </Reveal>
      </div>
      <div className="mt-20 md:px-10 lg:px-16">
        <ZoomImage name="living-4" alt="客餐廳連動空間" onOpen={onOpen} className="aspect-[16/9] md:aspect-[21/9]" />
      </div>
    </section>
  )
}

function Spaces({ onOpen }) {
  return (
    <section className="bg-linen py-28 md:py-40">
      <div className="container-x space-y-28 md:space-y-40">
        {spaces.map((s, i) => {
          const reverse = i % 2 === 1
          return (
            <div key={s.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-8 ${reverse ? 'lg:order-2 lg:col-start-5' : ''}`}>
                <ZoomImage name={s.img} alt={s.title} onOpen={onOpen} className="aspect-[4/3] lg:aspect-[3/2]" />
              </div>
              <Reveal className={`lg:col-span-4 ${reverse ? 'lg:order-1 lg:col-start-1' : ''}`}>
                <div className="flex items-baseline gap-5">
                  <span className="font-serif text-6xl font-light text-champagne">{s.no}</span>
                  <span className="font-serif text-xl italic text-taupe">{s.en}</span>
                </div>
                <h3 className="mt-6 text-3xl tracking-[0.3em] text-graphite md:text-4xl">{s.title}</h3>
                <LineGrow className="mt-8 w-16 text-champagne-deep" />
                <p className="mt-8 text-[15px] leading-9 tracking-[0.06em] text-taupe-dark">{s.text}</p>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {s.points.map((p) => (
                    <li key={p} className="border border-sand px-4 py-2 text-xs tracking-[0.15em] text-graphite">
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Gallery({ onOpen }) {
  const [cat, setCat] = useState('全部')
  const items = useMemo(() => (cat === '全部' ? gallery : gallery.filter((g) => g.cat === cat)), [cat])

  return (
    <section className="container-x py-28 md:py-40">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <SectionHeading no="02" en="Gallery" title="空間照片" desc="點擊任一張照片，進入全螢幕瀏覽。" />
        <Reveal>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="照片分類">
            {galleryCategories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`relative px-5 py-2.5 text-sm tracking-[0.2em] transition-colors duration-300 ${
                  cat === c ? 'text-ivory' : 'text-taupe-dark hover:text-graphite'
                }`}
              >
                {cat === c && (
                  <motion.span layoutId="gallery-tab" className="absolute inset-0 bg-graphite" transition={{ duration: 0.5, ease }} />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <motion.div layout className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.button
              layout
              key={g.img}
              type="button"
              onClick={() => onOpen(items, g.img)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.7, delay: i * 0.04, ease }}
              className="group relative mb-5 block w-full break-inside-avoid overflow-hidden"
              aria-label={`檢視 ${g.title}`}
            >
              <img
                src={img(g.img)}
                alt={g.title}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                  g.ratio === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'
                }`}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-graphite/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-0 left-0 flex w-full items-end justify-between p-5 text-ivory opacity-0 transition-all duration-500 group-hover:opacity-100">
                <span className="text-left">
                  <span className="eyebrow block text-champagne">{g.cat}</span>
                  <span className="mt-1 block text-sm tracking-[0.15em]">{g.title}</span>
                </span>
                <Expand className="h-4 w-4" />
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

function Equipment() {
  return (
    <section className="bg-graphite py-28 text-ivory md:py-40">
      <div className="container-x">
        <SectionHeading
          light
          no="03"
          en="Specifications"
          title="建材與設備"
          desc="每一項建材與設備，都與實品樣品屋完全一致，交屋即是您所見。"
        />
        <Stagger className="mt-20 grid gap-px bg-ivory/10 md:grid-cols-2 lg:grid-cols-3">
          {equipment.map((e, i) => (
            <StaggerItem key={e.cat} className="bg-graphite">
              <div className="h-full p-8 md:p-10">
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-sm text-champagne">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif text-base italic text-ivory/40">{e.en}</span>
                </div>
                <h3 className="mt-6 text-xl tracking-[0.25em]">{e.cat}</h3>
                <ul className="mt-8 space-y-4">
                  {e.items.map((it) => (
                    <li key={it} className="flex gap-4 text-sm leading-7 tracking-[0.05em] text-ivory/65">
                      <span className="mt-3 h-px w-3 shrink-0 bg-champagne" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-10 text-xs leading-6 tracking-[0.1em] text-ivory/40">
          ※ 建材設備以實際合約附表為準，建設公司保留同等級品替換之權利。
        </p>
      </div>
    </section>
  )
}
