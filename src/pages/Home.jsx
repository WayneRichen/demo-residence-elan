import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { facts, headlineNumbers, img, philosophy } from '../data/project'
import { articles } from '../data/updates'
import { ArrowRight } from '../components/Icons'
import { CountUp, ImageReveal, LineGrow, ParallaxImage, Reveal, SplitText, Stagger, StaggerItem } from '../components/Motion'
import { ease } from '../lib/motion'
import { ArrowLink, ReserveCTA, SectionHeading } from '../components/Sections'
import NewsCard from '../components/NewsCard'

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <ProjectFacts />
      <Philosophy />
      <Explore />
      <LatestNews />
      <ReserveCTA image="living-3" />
    </>
  )
}

/* ───────────── 全螢幕主視覺 ───────────── */
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const scrollNext = () => document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-graphite">
      <motion.div style={{ y: imgY }} className="absolute inset-0">
        <motion.img
          src={img('hero')}
          alt="ÉLAN RESIDENCE 建築外觀"
          className="h-full w-full object-cover object-[center_35%]"
          initial={{ scale: 1.25, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.8, ease }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/25 to-graphite/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-graphite/60 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-graphite/30 md:hidden" />

      <motion.div style={{ y: contentY, opacity: fade }} className="container-x relative flex h-full flex-col justify-end pb-36 md:pb-24">
        <motion.p
          className="eyebrow flex items-center gap-4 whitespace-nowrap text-champagne-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
        >
          Taipei · Da’an
          <span className="h-px w-8 bg-champagne/60 md:w-12" />
          Est. 2028
        </motion.p>

        <h1 className="mt-6 font-serif font-light leading-[0.85] text-ivory">
          <SplitText text="ÉLAN" delay={0.9} stagger={0.09} className="block text-[22vw] tracking-[0.12em] md:text-[11rem] lg:text-[13rem]" />
          <SplitText text="RESIDENCE" delay={1.3} stagger={0.04} className="mt-3 block text-2xl tracking-[0.62em] text-ivory/85 md:mt-4 md:text-4xl" />
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.9, ease }}
          >
            <p className="font-serif text-2xl italic text-ivory md:text-3xl">A New Perspective on Living.</p>
            <p className="mt-3 text-sm tracking-[0.35em] text-ivory/75 md:text-base">重新定義城市生活的質感</p>
          </motion.div>
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 2.1, ease }}
          >
            <Link to="/contact" className="btn-gold group">
              預約賞屋
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link to="/architecture" className="btn-outline-light">
              探索建築
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* 右側直書資訊 */}
      <motion.p
        className="absolute right-8 top-1/2 hidden -translate-y-1/2 text-xs tracking-[0.5em] text-ivory/60 [writing-mode:vertical-rl] lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
      >
        仁愛路四段　・　地上二十一層　・　六十八席
      </motion.p>

      {/* Scroll Down */}
      <motion.button
        type="button"
        onClick={scrollNext}
        aria-label="向下捲動"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-ivory/70 transition-colors hover:text-champagne"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
      >
        <span className="font-serif text-[10px] tracking-[0.5em]">SCROLL</span>
        <span className="relative block h-14 w-px overflow-hidden bg-ivory/20">
          <span className="animate-scroll-dot absolute left-0 top-0 block h-1/3 w-px bg-champagne" />
        </span>
      </motion.button>
    </section>
  )
}

/* ───────────── 品牌宣言＋關鍵數字 ───────────── */
function Statement() {
  return (
    <section id="intro" className="container-x py-28 md:py-40">
      <div className="grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <p className="eyebrow text-champagne-deep">01 — Prologue</p>
        </Reveal>
        <div className="lg:col-span-9">
          <Reveal>
            <h2 className="text-[1.9rem] font-light leading-[1.7] tracking-[0.18em] text-graphite md:text-5xl md:leading-[1.6]">
              在城市的中心，
              <br />
              為生活留一片<span className="text-champagne-deep">安靜的風景</span>。
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-2xl text-[15px] leading-9 tracking-[0.08em] text-taupe-dark">
              ÉLAN，法文意指「優雅的姿態與從容的氣度」。我們在大安區仁愛路的林蔭之間，以建築的語言重新思考城市居住——不以浮誇取勝，而是用比例、光線與材料，
              打造一座能隨時間沉澱的家。
            </p>
          </Reveal>
          <Stagger className="mt-20 grid grid-cols-2 gap-y-12 border-t border-sand pt-12 md:grid-cols-4">
            {headlineNumbers.map((n) => (
              <StaggerItem key={n.label}>
                <p className="font-serif text-5xl font-light text-graphite md:text-6xl">
                  <CountUp to={n.value} />
                  <span className="ml-1 text-2xl text-champagne-deep">{n.suffix}</span>
                </p>
                <p className="mt-3 text-xs tracking-[0.3em] text-taupe-dark">{n.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

/* ───────────── 建案基本資訊 ───────────── */
function ProjectFacts() {
  return (
    <section className="bg-linen py-28 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading no="02" en="Project Overview" title="建案基本資訊" />
          <ImageReveal src={img('arch-facade')} alt="建築立面" className="mt-12 aspect-[4/5] w-full" />
        </div>
        <div className="lg:col-span-7 lg:pt-28">
          <Stagger stagger={0.08}>
            {facts.map((f, i) => (
              <StaggerItem key={f.label} y={20}>
                <div className="group grid grid-cols-[3rem_7rem_1fr] items-baseline gap-4 border-b border-sand py-6 md:grid-cols-[4rem_9rem_1fr]">
                  <span className="font-serif text-sm text-taupe">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm tracking-[0.25em] text-taupe-dark">{f.label}</span>
                  <span className="text-base tracking-[0.12em] text-graphite transition-colors duration-500 group-hover:text-champagne-deep md:text-lg">
                    {f.value}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="mt-12">
            <ArrowLink to="/floor-plans">查看格局規劃</ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────────── 建築理念 ───────────── */
function Philosophy() {
  return (
    <section className="bg-graphite text-ivory">
      <ParallaxImage src={img('arch-white')} alt="建築量體" className="h-[55vh] min-h-[380px] md:h-[75vh]" strength={110} />
      <div className="container-x py-28 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-6"
            light
            no="03"
            en="Philosophy"
            title="建築理念"
            desc="我們相信，真正的奢華不是更多，而是更好——更好的光線、更好的空氣、更好的安靜。"
          />
        </div>
        <div className="mt-20 grid gap-px bg-ivory/10 md:grid-cols-3">
          {philosophy.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.15} className="bg-graphite p-2 md:px-10 md:first:pl-0">
              <div className="py-8">
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-sm tracking-[0.3em] text-champagne">{p.no}</span>
                  <span className="font-serif text-lg italic text-ivory/50">{p.en}</span>
                </div>
                <p className="mt-10 text-7xl font-extralight text-ivory md:text-8xl">{p.title}</p>
                <LineGrow className="mt-10 w-full text-ivory/15" delay={0.3 + i * 0.15} />
                <p className="mt-8 text-sm leading-8 tracking-[0.08em] text-ivory/65">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── 探索索引 ───────────── */
const exploreItems = [
  { to: '/architecture', no: '01', zh: '建築設計', en: 'Architecture', img: 'arch-glass' },
  { to: '/residence', no: '02', zh: '住宅空間', en: 'Residence', img: 'living-1' },
  { to: '/floor-plans', no: '03', zh: '格局介紹', en: 'Floor Plans', img: 'living-4' },
  { to: '/location', no: '04', zh: '地段介紹', en: 'Location', img: 'location-taipei' },
]

function Explore() {
  const [hover, setHover] = useState(0)
  return (
    <section className="container-x py-28 md:py-40">
      <SectionHeading no="04" en="Explore" title="走進 ÉLAN" />
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {exploreItems.map((item, i) => (
            <Reveal key={item.to} delay={i * 0.08}>
              <Link
                to={item.to}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                className="group flex items-center gap-6 border-b border-sand py-8 md:gap-10"
              >
                <span className="font-serif text-sm text-taupe">{item.no}</span>
                <span className="flex flex-1 flex-col md:flex-row md:items-baseline md:gap-8">
                  <span
                    className={`text-2xl tracking-[0.25em] transition-colors duration-500 md:text-4xl ${
                      hover === i ? 'text-graphite' : 'text-graphite/45'
                    }`}
                  >
                    {item.zh}
                  </span>
                  <span className="mt-1 font-serif text-lg italic text-taupe md:mt-0">{item.en}</span>
                </span>
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500 ${
                    hover === i ? 'border-champagne bg-champagne text-graphite' : 'border-sand text-taupe'
                  }`}
                >
                  <ArrowRight />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-linen">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={exploreItems[hover].img}
                src={img(exploreItems[hover].img)}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.15 }}
                animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease }}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────── 最新消息 ───────────── */
function LatestNews() {
  const latest = articles.slice(0, 3)
  return (
    <section className="bg-linen py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading no="05" en="Updates" title="建案消息" />
          <Reveal>
            <ArrowLink to="/updates">所有消息</ArrowLink>
          </Reveal>
        </div>
        <Stagger className="mt-16 grid gap-10 md:grid-cols-3">
          {latest.map((a) => (
            <StaggerItem key={a.id}>
              <NewsCard article={a} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
