import { img } from '../data/project'
import { amenities, architect, exteriorFeatures, materials, principles } from '../data/architecture'
import { ImageReveal, LineGrow, ParallaxImage, Reveal, Stagger, StaggerItem } from '../components/Motion'
import { PageHero, ReserveCTA, SectionHeading } from '../components/Sections'

export default function Architecture() {
  return (
    <>
      <PageHero
        no="02"
        en="Architecture"
        title="建築設計"
        image="arch-white"
        desc="以比例、光線與材料構築的城市地標。從街道尺度到天際線，每一個細節都經過反覆推敲。"
      />
      <Architect />
      <Principles />
      <Exterior />
      <Amenities />
      <Materials />
      <ReserveCTA image="arch-facade" />
    </>
  )
}

function Architect() {
  return (
    <section className="container-x py-28 md:py-40">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <ImageReveal src={img('arch-blueprint')} alt="建築師手稿" className="aspect-[4/5] w-full" imgClassName="object-[70%_85%]" />
          <Reveal delay={0.2}>
            <p className="mt-4 text-xs tracking-[0.2em] text-taupe">設計手稿｜ÉLAN 立面研究，2023</p>
          </Reveal>
        </div>
        <div className="lg:col-span-7 lg:pt-10">
          <SectionHeading no="01" en="The Architect" title="建築師介紹" />
          <Reveal delay={0.1}>
            <div className="mt-12 flex items-end gap-6">
              <p className="font-serif text-6xl font-light text-graphite md:text-7xl">{architect.en}</p>
              <p className="mb-2 text-xl tracking-[0.4em] text-taupe-dark">{architect.name}</p>
            </div>
            <p className="mt-3 text-sm tracking-[0.2em] text-champagne-deep">{architect.title}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <blockquote className="relative mt-12 border-l border-champagne pl-8 text-xl leading-loose tracking-[0.15em] text-graphite md:text-2xl">
              「{architect.quote}」
            </blockquote>
          </Reveal>
          {architect.bio.map((p, i) => (
            <Reveal key={i} delay={0.25 + i * 0.1}>
              <p className="mt-8 text-[15px] leading-9 tracking-[0.06em] text-taupe-dark">{p}</p>
            </Reveal>
          ))}
          <Stagger className="mt-12 border-t border-sand">
            {architect.credentials.map((c) => (
              <StaggerItem key={c.year} y={16}>
                <div className="flex items-baseline gap-8 border-b border-sand py-5">
                  <span className="font-serif text-lg text-champagne-deep">{c.year}</span>
                  <span className="text-sm tracking-[0.15em] text-graphite">{c.text}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section className="bg-linen py-28 md:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              no="02"
              en="Design Philosophy"
              title="建築設計理念"
              desc="一座好的建築，應該同時屬於住戶與城市。我們以三個原則，回應台北的氣候、街道與時間。"
            />
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {principles.map((p) => (
            <Reveal key={p.no} className="border-t border-sand py-14 first:border-t-0 first:pt-0 md:py-20">
              <div className="flex items-start gap-8 md:gap-14">
                <span className="font-serif text-6xl font-light leading-none text-champagne md:text-8xl">{p.no}</span>
                <div>
                  <p className="font-serif text-lg italic text-taupe">{p.en}</p>
                  <h3 className="mt-3 text-2xl tracking-[0.2em] text-graphite md:text-3xl">{p.title}</h3>
                  <p className="mt-6 text-[15px] leading-9 tracking-[0.06em] text-taupe-dark">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Exterior() {
  return (
    <section className="py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          no="03"
          en="Exterior"
          title="外觀特色"
          desc="立面是建築與城市對話的方式。ÉLAN 以垂直格柵、玻璃帷幕與空中花園，構成一張安靜而有層次的城市表情。"
        />
      </div>
      <div className="mt-20 space-y-28 md:space-y-40">
        {exteriorFeatures.map((f, i) => {
          const reverse = i % 2 === 1
          return (
            <div key={f.no} className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-7 ${reverse ? 'lg:order-2 lg:col-start-6' : ''}`}>
                <ParallaxImage src={img(f.img)} alt={f.title} className="aspect-[4/3] w-full" strength={60} />
              </div>
              <div className={`lg:col-span-4 ${reverse ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'}`}>
                <Reveal>
                  <p className="font-serif text-sm tracking-[0.3em] text-champagne-deep">{f.no}</p>
                  <p className="mt-6 font-serif text-xl italic text-taupe">{f.en}</p>
                  <h3 className="mt-2 text-2xl tracking-[0.2em] text-graphite md:text-3xl">{f.title}</h3>
                  <LineGrow className="mt-8 w-16 text-champagne" />
                  <p className="mt-8 text-[15px] leading-9 tracking-[0.06em] text-taupe-dark">{f.text}</p>
                  <ul className="mt-8 space-y-3">
                    {f.spec.map((s) => (
                      <li key={s} className="flex items-center gap-4 text-sm tracking-[0.12em] text-graphite">
                        <span className="h-1 w-1 rounded-full bg-champagne-deep" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Amenities() {
  return (
    <section className="bg-graphite py-28 text-ivory md:py-40">
      <div className="container-x">
        <SectionHeading
          light
          no="04"
          en="Amenities"
          title="公設空間"
          desc="約 480 坪的公共設施，從迎賓、運動到交誼，讓家的範圍延伸到每一個日常。"
        />
        <Stagger className="mt-20 grid gap-x-10 gap-y-16 md:grid-cols-2" stagger={0.15}>
          {amenities.map((a, i) => (
            <StaggerItem key={a.title} className={i % 2 === 1 ? 'md:mt-24' : ''}>
              <div className="group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={img(a.img)}
                    alt={a.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <span className="absolute left-0 top-0 bg-graphite px-4 py-2 font-serif text-sm tracking-[0.2em] text-champagne">
                    {a.floor}
                  </span>
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-6">
                  <h3 className="text-xl tracking-[0.2em]">{a.title}</h3>
                  <span className="font-serif text-base italic text-ivory/45">{a.en}</span>
                </div>
                <p className="mt-3 text-sm leading-7 tracking-[0.06em] text-ivory/60">{a.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function Materials() {
  return (
    <section className="container-x py-28 md:py-40">
      <SectionHeading
        no="05"
        en="Materials"
        title="建材介紹"
        desc="選擇會隨時間變得更美的材料：天然石材、青銅與實木，在歲月裡留下屬於這個家的痕跡。"
      />
      <Stagger className="mt-20 grid gap-px bg-sand sm:grid-cols-2 lg:grid-cols-4">
        {materials.map((m) => (
          <StaggerItem key={m.name} className="bg-ivory">
            <div className="group h-full p-6 md:p-8">
              <div className="relative aspect-square overflow-hidden">
                <div
                  className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  style={{ background: m.swatch }}
                />
                {/* 細紋理 */}
                <div
                  className="absolute inset-0 opacity-30 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(115deg, rgba(255,255,255,.25) 0 1px, transparent 1px 9px), repeating-linear-gradient(25deg, rgba(0,0,0,.12) 0 1px, transparent 1px 13px)',
                  }}
                />
              </div>
              <p className="mt-6 font-serif text-base italic text-taupe">{m.en}</p>
              <h3 className="mt-1 text-lg tracking-[0.2em] text-graphite">{m.name}</h3>
              <p className="mt-3 text-xs tracking-[0.15em] text-champagne-deep">{m.use}</p>
              <p className="mt-4 text-sm leading-7 tracking-[0.05em] text-taupe-dark">{m.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
