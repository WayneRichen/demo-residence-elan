import { Link } from 'react-router-dom'
import { img } from '../data/project'

export default function NewsCard({ article, large = false }) {
  return (
    <Link to={`/updates/${article.id}`} className="group block">
      <div className={`overflow-hidden bg-sand ${large ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <img
          src={img(article.img)}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </div>
      <div className="mt-6 flex items-center gap-4 text-xs tracking-[0.2em]">
        <span className="text-champagne-deep">{article.cat}</span>
        <span className="h-px w-6 bg-sand" />
        <span className="font-serif text-sm text-taupe">{article.date}</span>
      </div>
      <h3
        className={`mt-4 leading-relaxed tracking-[0.12em] text-graphite transition-colors duration-500 group-hover:text-champagne-deep ${
          large ? 'text-2xl md:text-3xl' : 'text-lg'
        }`}
      >
        {article.title}
      </h3>
      {large && <p className="mt-4 text-sm leading-8 tracking-[0.06em] text-taupe-dark">{article.excerpt}</p>}
    </Link>
  )
}
