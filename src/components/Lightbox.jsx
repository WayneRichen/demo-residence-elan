import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { img } from '../data/project'
import { ArrowLeft, ArrowRight, Close } from './Icons'
import { ease } from '../lib/motion'

/**
 * 全螢幕圖片燈箱
 * items: [{ img, title, cat }]；index 為 null 時關閉
 */
export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null && index !== undefined
  const [dir, setDir] = useState(1)

  const go = useCallback(
    (step) => {
      setDir(step)
      onChange((index + step + items.length) % items.length)
    },
    [index, items.length, onChange],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, go, onClose])

  const item = open ? items[index] : null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col bg-graphite/97 text-ivory backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          role="dialog"
          aria-modal="true"
          aria-label="空間照片 Gallery"
        >
          {/* 頂部列 */}
          <div className="flex items-center justify-between px-6 py-5 md:px-10">
            <p className="font-serif text-sm tracking-[0.3em] text-ivory/70">
              <span className="text-champagne">{String(index + 1).padStart(2, '0')}</span>
              <span className="mx-3">/</span>
              {String(items.length).padStart(2, '0')}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 transition hover:border-champagne hover:text-champagne"
            >
              <Close className="h-5 w-5" />
            </button>
          </div>

          {/* 主圖 */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 md:px-24">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.img
                key={item.img}
                src={img(item.img)}
                alt={item.title}
                custom={dir}
                variants={{
                  enter: (d) => ({ opacity: 0, x: d * 80 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d) => ({ opacity: 0, x: d * -80 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1)
                  else if (info.offset.x > 60) go(-1)
                }}
                className="max-h-full max-w-full cursor-grab object-contain active:cursor-grabbing"
                draggable={false}
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="上一張"
              className="absolute left-4 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 transition hover:border-champagne hover:text-champagne md:flex"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="下一張"
              className="absolute right-4 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 transition hover:border-champagne hover:text-champagne md:flex"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          {/* 說明＋縮圖 */}
          <div className="px-6 pb-6 pt-5 md:px-10">
            <div className="mb-4 flex items-baseline gap-4">
              {item.cat && <span className="eyebrow text-champagne">{item.cat}</span>}
              <span className="text-sm tracking-[0.15em]">{item.title}</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {items.map((it, i) => (
                <button
                  type="button"
                  key={it.img}
                  onClick={() => {
                    setDir(i > index ? 1 : -1)
                    onChange(i)
                  }}
                  aria-label={`檢視 ${it.title}`}
                  className={`h-14 w-20 shrink-0 overflow-hidden transition-all duration-300 ${
                    i === index ? 'opacity-100 ring-1 ring-champagne ring-offset-2 ring-offset-graphite' : 'opacity-40 hover:opacity-80'
                  }`}
                >
                  <img src={img(it.img)} alt="" className="h-full w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
