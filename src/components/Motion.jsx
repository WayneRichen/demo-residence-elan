import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'motion/react'
import { ease } from '../lib/motion'


/** 捲動進場：淡入＋上移 */
export function Reveal({ children, delay = 0, y = 40, className = '', amount = 0.2 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** 一組子元素依序進場 */
export function Stagger({ children, className = '', stagger = 0.12, amount = 0.15 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '', y = 32 }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
      }}
    >
      {children}
    </motion.div>
  )
}

/** 圖片以「布幕拉開」方式進場 */
export function ImageReveal({ src, alt, className = '', imgClassName = '', direction = 'up', delay = 0 }) {
  const from = {
    up: 'inset(100% 0% 0% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }[direction]
  // 偵測可見度放在未裁切的外層：完全被 clip-path 遮住的元素不會觸發 IntersectionObserver
  return (
    <motion.div
      className={`relative ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden"
        variants={{ hidden: { clipPath: from }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.4, delay, ease }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          className={`h-full w-full object-cover ${imgClassName}`}
          variants={{ hidden: { scale: 1.25 }, show: { scale: 1 } }}
          transition={{ duration: 1.8, delay, ease }}
        />
      </motion.div>
    </motion.div>
  )
}

/** 視差圖片：隨捲動緩慢位移 */
export function ParallaxImage({ src, alt, className = '', strength = 70 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength])
  return (
    <div ref={ref} className={`overflow-hidden ${className.includes('absolute') ? '' : 'relative'} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, top: -strength, height: `calc(100% + ${strength * 2}px)` }}
        className="absolute left-0 w-full object-cover"
      />
    </div>
  )
}

/** 數字滾動 */
export function CountUp({ to, decimals = 0, duration = 2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration, ease, onUpdate: (v) => setVal(v) })
    return () => controls.stop()
  }, [inView, to, duration])
  return <span ref={ref}>{val.toFixed(decimals)}</span>
}

/** 逐字進場標題（適用英文字母） */
export function SplitText({ text, className = '', delay = 0, stagger = 0.045 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: delay + i * stagger, ease }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** 細線由左向右展開 */
export function LineGrow({ className = '', delay = 0 }) {
  return (
    <motion.span
      className={`block h-px origin-left bg-current ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease }}
    />
  )
}
