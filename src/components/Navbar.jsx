import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { contact, navItems } from '../data/project'
import { ease } from '../lib/motion'

export function Wordmark({ light = true, className = '' }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className={`font-serif text-[26px] font-medium tracking-[0.28em] ${light ? 'text-ivory' : 'text-graphite'}`}>
        ÉLAN
      </span>
      <span className="mt-1.5 flex items-center gap-2">
        <span className="h-px w-5 bg-champagne" />
        <span className={`font-serif text-[9px] tracking-[0.55em] ${light ? 'text-ivory/70' : 'text-taupe-dark'}`}>
          RESIDENCE
        </span>
      </span>
    </span>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  // 記錄選單在哪個頁面開啟；換頁後自動視為關閉
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname
  const setOpen = (fn) => setOpenOn(fn(open) ? pathname : null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 開啟手機選單時鎖定背景捲動
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  const solid = scrolled && !open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          solid ? 'bg-graphite/85 py-3 backdrop-blur-md' : 'bg-transparent py-6'
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <Link to="/" aria-label="ÉLAN RESIDENCE 首頁" className="relative z-10">
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="主要導覽">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative py-2 text-[13px] tracking-[0.2em] transition-colors duration-300 ${
                    isActive ? 'text-champagne' : 'text-ivory/80 hover:text-ivory'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-champagne transition-all duration-500 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-gold !px-6 !py-2.5 !text-[13px]">
              預約賞屋
            </Link>
          </nav>

          <div className="relative z-10 flex items-center gap-4 lg:hidden">
            <Link
              to="/contact"
              className={`border border-champagne px-4 py-2 text-xs tracking-[0.2em] text-champagne transition-opacity ${
                open ? 'pointer-events-none opacity-0' : ''
              }`}
            >
              預約賞屋
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? '關閉選單' : '開啟選單'}
              aria-expanded={open}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[7px]"
            >
              <span
                className={`block h-px w-7 bg-ivory transition-transform duration-500 ${open ? 'translate-y-[4px] rotate-45' : ''}`}
              />
              <span
                className={`block h-px w-7 bg-ivory transition-transform duration-500 ${open ? '-translate-y-[4px] -rotate-45' : ''}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* 手機全螢幕選單 */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-graphite pt-28 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease }}
          >
            <nav className="container-x flex flex-1 flex-col" aria-label="手機導覽">
              {[{ to: '/', label: '建案首頁', en: 'Home' }, ...navItems, { to: '/contact', label: '預約賞屋', en: 'Contact' }].map(
                (item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 + i * 0.06, ease }}
                    className="border-b border-ivory/10"
                  >
                    <NavLink
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        `flex items-baseline gap-5 py-4 ${isActive ? 'text-champagne' : 'text-ivory'}`
                      }
                    >
                      <span className="w-6 font-serif text-xs text-taupe">{String(i).padStart(2, '0')}</span>
                      <span className="text-xl tracking-[0.2em]">{item.label}</span>
                      <span className="ml-auto font-serif text-sm italic text-taupe">{item.en}</span>
                    </NavLink>
                  </motion.div>
                ),
              )}
              <motion.div
                className="mt-auto pb-10 pt-8 text-sm text-taupe"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <a href={contact.phoneHref} className="font-serif text-2xl tracking-wider text-ivory">
                  {contact.phone}
                </a>
                <p className="mt-2">{contact.hours}</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
