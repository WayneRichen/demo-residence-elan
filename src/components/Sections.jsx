import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { img } from '../data/project'
import { ArrowRight } from './Icons'
import { ParallaxImage, Reveal } from './Motion'
import { ease } from '../lib/motion'

/** 各內頁共用的頁首主視覺 */
export function PageHero({ no, en, title, desc, image, position = 'center' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative flex h-[78vh] min-h-[560px] items-end overflow-hidden bg-graphite">
      <motion.img
        src={img(image)}
        alt=""
        style={{ y, objectPosition: position }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/40 to-graphite/30" />
      <motion.div style={{ opacity }} className="container-x relative pb-16 md:pb-24">
        <motion.p
          className="eyebrow flex items-center gap-4 text-champagne"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <span>{no}</span>
          <span className="h-px w-12 bg-champagne/60" />
          <span>{en}</span>
        </motion.p>
        <div className="overflow-hidden">
          <motion.h1
            className="mt-6 text-4xl font-light tracking-[0.25em] text-ivory md:text-6xl"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease }}
          >
            {title}
          </motion.h1>
        </div>
        {desc && (
          <motion.p
            className="mt-6 max-w-xl text-sm leading-8 tracking-[0.1em] text-ivory/75 md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease }}
          >
            {desc}
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}

/** 區塊標題：編號＋英文眉標＋中文標題 */
export function SectionHeading({ no, en, title, desc, light = false, align = 'left', className = '' }) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} ${className}`}>
      <p
        className={`eyebrow flex items-center gap-4 ${center ? 'justify-center' : ''} ${
          light ? 'text-champagne' : 'text-champagne-deep'
        }`}
      >
        {no && <span>{no}</span>}
        <span className={`h-px w-10 ${light ? 'bg-champagne/50' : 'bg-champagne-deep/40'}`} />
        <span>{en}</span>
      </p>
      <h2
        className={`mt-5 text-3xl font-light leading-snug tracking-[0.18em] md:text-[2.6rem] ${
          light ? 'text-ivory' : 'text-graphite'
        }`}
      >
        {title}
      </h2>
      {desc && (
        <p
          className={`mt-6 max-w-2xl text-[15px] leading-8 tracking-[0.06em] ${center ? 'mx-auto' : ''} ${
            light ? 'text-ivory/70' : 'text-taupe-dark'
          }`}
        >
          {desc}
        </p>
      )}
    </Reveal>
  )
}

/** 頁面底部共用「預約賞屋」區塊 */
export function ReserveCTA({ image = 'living-2' }) {
  return (
    <section className="relative overflow-hidden bg-graphite">
      <ParallaxImage src={img(image)} alt="" className="absolute inset-0 opacity-35" strength={90} />
      <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/80 to-graphite/40" />
      <div className="container-x relative grid gap-10 py-28 md:grid-cols-2 md:items-end md:py-36">
        <Reveal>
          <p className="eyebrow text-champagne">Private Viewing</p>
          <h2 className="mt-6 text-3xl font-light leading-relaxed tracking-[0.2em] text-ivory md:text-5xl md:leading-snug">
            親臨現場，
            <br />
            感受光與尺度
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="md:justify-self-end">
          <p className="max-w-sm text-sm leading-8 tracking-[0.08em] text-ivory/70">
            一比一實品樣品屋開放預約參觀，由專人為您一對一導覽建築、格局與建材細節。
          </p>
          <Link to="/contact" className="btn-gold group mt-8">
            預約賞屋
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

/** 文字連結＋箭頭 */
export function ArrowLink({ to, children, light = false, className = '' }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-4 text-sm tracking-[0.2em] ${
        light ? 'text-ivory' : 'text-graphite'
      } ${className}`}
    >
      <span className="link-line">{children}</span>
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 group-hover:border-champagne group-hover:bg-champagne group-hover:text-graphite ${
          light ? 'border-ivory/40' : 'border-graphite/25'
        }`}
      >
        <ArrowRight />
      </span>
    </Link>
  )
}
