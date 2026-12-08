import { Link } from 'react-router-dom'
import { contact, navItems } from '../data/project'
import { Wordmark } from './Navbar'

export default function Footer() {
  return (
    <footer className="bg-graphite text-ivory/70">
      <div className="container-x grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark />
          <p className="mt-8 max-w-sm font-serif text-2xl italic leading-snug text-ivory/90">
            A New Perspective on Living.
          </p>
          <p className="mt-2 text-sm tracking-[0.15em]">重新定義城市生活的質感</p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-6 text-champagne">Explore</p>
          <ul className="space-y-3 text-sm tracking-[0.15em]">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-line hover:text-ivory">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="link-line hover:text-ivory">
                預約賞屋
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow mb-6 text-champagne">Visit</p>
          <a href={contact.phoneHref} className="font-serif text-3xl tracking-wider text-ivory">
            {contact.phone}
          </a>
          <p className="mt-4 text-sm leading-7">
            {contact.gallery}
            <br />
            {contact.hours}
          </p>
          <Link to="/contact" className="btn-outline-light mt-8 !px-6 !py-3">
            預約賞屋
          </Link>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs leading-6 text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            本網站為作品集展示用之<strong className="font-medium text-champagne/80">虛構建案</strong>
            ，所有建案資訊、人物、活動與聯絡方式皆為虛構。
          </p>
          <p>
            Photography via{' '}
            <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="link-line">
              Unsplash
            </a>{' '}
            · © 2026 ÉLAN RESIDENCE
          </p>
        </div>
      </div>
    </footer>
  )
}
