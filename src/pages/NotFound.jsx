import { Link } from 'react-router-dom'
import { img } from '../data/project'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-graphite">
      <img src={img('arch-glass')} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="container-x relative text-ivory">
        <p className="eyebrow text-champagne">404 — Page Not Found</p>
        <h1 className="mt-6 text-3xl font-light tracking-[0.25em] md:text-5xl">找不到這個頁面</h1>
        <p className="mt-6 max-w-md text-sm leading-8 tracking-[0.08em] text-ivory/65">
          您要找的頁面可能已移除或網址有誤。歡迎回到首頁，繼續探索 ÉLAN RESIDENCE。
        </p>
        <Link to="/" className="btn-gold mt-10">
          返回首頁
        </Link>
      </div>
    </section>
  )
}
