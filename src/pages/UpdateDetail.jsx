import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { img } from '../data/project'
import { articles } from '../data/updates'
import NewsCard from '../components/NewsCard'
import { ArrowLeft, ArrowRight } from '../components/Icons'
import { ImageReveal, Reveal } from '../components/Motion'
import { ease } from '../lib/motion'
import { ReserveCTA } from '../components/Sections'
import NotFound from './NotFound'

export default function UpdateDetail() {
  const { id } = useParams()
  const index = articles.findIndex((a) => a.id === id)
  const article = articles[index]

  useEffect(() => {
    if (article) document.title = `${article.title}｜ÉLAN RESIDENCE`
  }, [article])

  if (!article) return <NotFound />

  const prev = articles[index + 1] // 較舊
  const next = articles[index - 1] // 較新
  const related = articles.filter((a) => a.id !== article.id).slice(0, 3)

  return (
    <>
      {/* 標頭 */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-graphite pt-32">
        <motion.img
          src={img(article.img)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/50 to-graphite/30" />
        <div className="container-x relative pb-16 md:pb-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease }}>
            <Link to="/updates" className="group inline-flex items-center gap-3 text-xs tracking-[0.25em] text-ivory/60 hover:text-champagne">
              <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" />
              建案消息
            </Link>
            <div className="mt-8 flex items-center gap-4 text-xs tracking-[0.25em]">
              <span className="text-champagne">{article.cat}</span>
              <span className="h-px w-8 bg-champagne/50" />
              <span className="font-serif text-sm text-ivory/70">{article.date}</span>
            </div>
            <h1 className="mt-6 max-w-4xl text-3xl font-light leading-snug tracking-[0.15em] text-ivory md:text-5xl md:leading-snug">
              {article.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* 內文 */}
      <article className="container-x py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="border-b border-sand pb-10 text-lg leading-9 tracking-[0.08em] text-graphite md:text-xl md:leading-10">
              {article.excerpt}
            </p>
          </Reveal>

          {article.event && (
            <Reveal className="mt-10">
              <dl className="grid gap-px bg-sand sm:grid-cols-3">
                {[
                  ['活動時間', article.event.when],
                  ['活動地點', article.event.where],
                  ['名額', article.event.quota],
                ].map(([k, v]) => (
                  <div key={k} className="bg-linen p-6">
                    <dt className="text-xs tracking-[0.25em] text-champagne-deep">{k}</dt>
                    <dd className="mt-2 text-sm leading-7 tracking-[0.08em] text-graphite">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}

          <div className="mt-6">
            {article.body.map((b, i) => {
              if (b.h)
                return (
                  <Reveal key={i}>
                    <h2 className="mt-14 flex items-center gap-4 text-xl tracking-[0.2em] text-graphite md:text-2xl">
                      <span className="h-px w-8 bg-champagne-deep" />
                      {b.h}
                    </h2>
                  </Reveal>
                )
              if (b.quote)
                return (
                  <Reveal key={i}>
                    <blockquote className="my-14 border-l border-champagne py-2 pl-8">
                      <p className="text-xl leading-loose tracking-[0.15em] text-graphite md:text-2xl">「{b.quote}」</p>
                      <footer className="mt-4 text-xs tracking-[0.25em] text-taupe">— {b.by}</footer>
                    </blockquote>
                  </Reveal>
                )
              if (b.img)
                return (
                  <figure key={i} className="my-14 md:-mx-16">
                    <ImageReveal src={img(b.img)} alt={b.caption} className="aspect-[16/9]" />
                    <figcaption className="mt-3 text-xs tracking-[0.15em] text-taupe">{b.caption}</figcaption>
                  </figure>
                )
              return (
                <Reveal key={i}>
                  <p className="mt-8 text-[15px] leading-9 tracking-[0.06em] text-taupe-dark md:text-base md:leading-[2.2]">{b.p}</p>
                </Reveal>
              )
            })}
          </div>

          {article.event && (
            <Reveal className="mt-14">
              <Link to="/contact" className="btn-gold group">
                預約參加活動
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          )}

          {/* 上下篇 */}
          <nav className="mt-20 grid grid-cols-2 border-y border-sand" aria-label="文章導覽">
            <div className="border-r border-sand py-8 pr-6">
              {prev && (
                <Link to={`/updates/${prev.id}`} className="group block">
                  <span className="flex items-center gap-2 text-xs tracking-[0.25em] text-taupe">
                    <ArrowLeft className="h-3.5 w-3.5" /> 上一篇
                  </span>
                  <span className="mt-3 block text-sm leading-7 tracking-[0.08em] text-graphite transition-colors group-hover:text-champagne-deep">
                    {prev.title}
                  </span>
                </Link>
              )}
            </div>
            <div className="py-8 pl-6 text-right">
              {next && (
                <Link to={`/updates/${next.id}`} className="group block">
                  <span className="flex items-center justify-end gap-2 text-xs tracking-[0.25em] text-taupe">
                    下一篇 <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-3 block text-sm leading-7 tracking-[0.08em] text-graphite transition-colors group-hover:text-champagne-deep">
                    {next.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </article>

      {/* 延伸閱讀 */}
      <section className="bg-linen py-20 md:py-28">
        <div className="container-x">
          <p className="eyebrow text-champagne-deep">More Updates</p>
          <h2 className="mt-4 text-2xl font-light tracking-[0.2em] text-graphite md:text-3xl">延伸閱讀</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {related.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        </div>
      </section>

      <ReserveCTA />
    </>
  )
}
