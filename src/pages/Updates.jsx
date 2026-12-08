import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { articles, milestones, progressPercent, updateCategories } from '../data/updates'
import NewsCard from '../components/NewsCard'
import { CountUp, Reveal } from '../components/Motion'
import { ease } from '../lib/motion'
import { PageHero, SectionHeading } from '../components/Sections'

export default function Updates() {
  return (
    <>
      <PageHero
        no="06"
        en="Updates"
        title="建案消息"
        image="news-site"
        desc="最新消息、工程進度與活動資訊，陪您一同見證 ÉLAN 從藍圖到家的每一步。"
      />
      <Progress />
      <NewsList />
    </>
  )
}

function Progress() {
  return (
    <section className="bg-graphite py-24 text-ivory md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading light no="01" en="Construction Progress" title="建案進度" />
          <Reveal className="lg:text-right">
            <p className="font-serif text-7xl font-light text-champagne md:text-8xl">
              <CountUp to={progressPercent} />
              <span className="text-3xl">%</span>
            </p>
            <p className="mt-2 text-xs tracking-[0.3em] text-ivory/50">整體工程進度｜更新於 2026.11.20</p>
          </Reveal>
        </div>

        {/* 進度條 */}
        <div className="relative mt-14 h-px bg-ivory/15">
          <motion.div
            className="absolute left-0 top-0 h-px bg-champagne"
            initial={{ width: 0 }}
            whileInView={{ width: `${progressPercent}%` }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease }}
          />
        </div>

        {/* 里程碑 */}
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-7 lg:gap-4">
          {milestones.map((m, i) => (
            <motion.li
              key={m.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease }}
              className="relative flex gap-4 lg:block"
            >
              <span
                className={`mt-1.5 flex h-3 w-3 shrink-0 items-center justify-center rounded-full border lg:mt-0 ${
                  m.done ? 'border-champagne bg-champagne' : m.current ? 'border-champagne' : 'border-ivory/30'
                }`}
              >
                {m.current && <span className="h-1.5 w-1.5 animate-ping rounded-full bg-champagne" />}
              </span>
              <span className="block lg:mt-5">
                <span className={`block font-serif text-lg ${m.done || m.current ? 'text-champagne' : 'text-ivory/40'}`}>{m.date}</span>
                <span className={`mt-1 block text-sm tracking-[0.15em] ${m.done || m.current ? 'text-ivory' : 'text-ivory/45'}`}>
                  {m.title}
                </span>
                {m.current && <span className="mt-2 inline-block border border-champagne/50 px-2 py-0.5 text-[10px] tracking-[0.2em] text-champagne">施工中</span>}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function NewsList() {
  const [cat, setCat] = useState('全部')
  const list = useMemo(() => (cat === '全部' ? articles : articles.filter((a) => a.cat === cat)), [cat])
  const [featured, ...rest] = list

  return (
    <section className="container-x py-24 md:py-32">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <SectionHeading no="02" en="News & Events" title="最新消息" />
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="消息分類">
          {updateCategories.map((c) => (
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
              {cat === c && <motion.span layoutId="news-tab" className="absolute inset-0 bg-graphite" transition={{ duration: 0.5, ease }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={cat}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease }}
        >
          {featured && (
            <div className="mt-16 border-b border-sand pb-16">
              <NewsCard article={featured} large />
            </div>
          )}
          <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
