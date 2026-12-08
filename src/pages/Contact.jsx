import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { contact, img } from '../data/project'
import { ArrowRight, Check, Phone } from '../components/Icons'
import { Reveal } from '../components/Motion'
import { ease } from '../lib/motion'
import { PageHero } from '../components/Sections'

const unitTypes = ['2 房', '3 房', '4 房', '尚未決定']
const timeSlots = [
  { label: '10:00 – 12:00', start: 10 },
  { label: '14:00 – 16:00', start: 14 },
  { label: '16:00 – 18:00', start: 16 },
]
const weekdays = ['日', '一', '二', '三', '四', '五', '六']

const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const formatDate = (iso) => {
  if (!iso) return ''
  const d = new Date(`${iso}T00:00:00`)
  return `${iso.replaceAll('-', '/')}（${weekdays[d.getDay()]}）`
}

function validate(v, { today }) {
  const e = {}
  if (!v.name.trim()) e.name = '請輸入您的姓名'
  const phone = v.phone.replace(/[\s-]/g, '')
  if (!phone) e.phone = '請輸入聯絡電話'
  else if (!/^09\d{8}$/.test(phone)) e.phone = '請輸入有效的手機號碼，例如 0912-345-678'
  if (!v.email.trim()) e.email = '請輸入 Email'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Email 格式不正確'
  if (!v.type) e.type = '請選擇感興趣的房型'
  if (!v.date) e.date = '請選擇預約日期'
  else if (v.date < today) e.date = '預約日期不可早於今天'
  if (!v.slot) e.slot = '請選擇預約時段'
  if (!v.agree) e.agree = '請勾選同意個人資料使用說明'
  return e
}

export default function Contact() {
  const [params] = useSearchParams()
  const presetType = unitTypes.includes(params.get('type')) ? params.get('type') : ''

  const [now] = useState(() => new Date())
  const today = toISO(now)
  const maxDate = toISO(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 60))

  const empty = { name: '', phone: '', email: '', type: presetType, date: '', slot: '', note: '', agree: false }
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | tried | sending | done
  const formTop = useRef(null)

  // 若選擇今天，已開始的時段不可預約
  const disabledSlot = (slot) => values.date === today && slot.start <= now.getHours()

  const set = (k, v) => {
    const next = { ...values, [k]: v }
    if (k === 'date' && next.slot) {
      const s = timeSlots.find((t) => t.label === next.slot)
      if (next.date === today && s.start <= now.getHours()) next.slot = ''
    }
    setValues(next)
    if (touched[k] || status === 'tried') setErrors(validate(next, { today }))
  }
  const blur = (k) => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values, { today }))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(values, { today })
    setErrors(errs)
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])))
    if (Object.keys(errs).length) {
      setStatus('tried')
      const first = document.querySelector(`[data-field="${Object.keys(errs)[0]}"]`)
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setStatus('sending')
    // 作品集展示：模擬送出，不會真的傳送資料
    setTimeout(() => {
      setStatus('done')
      window.scrollTo({ top: formTop.current.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' })
    }, 1400)
  }

  const reset = () => {
    setValues({ ...empty, type: '' })
    setErrors({})
    setTouched({})
    setStatus('idle')
  }

  const err = (k) => touched[k] && errors[k]

  return (
    <>
      <PageHero
        no="07"
        en="Private Viewing"
        title="預約賞屋"
        image="living-2"
        desc="留下您的聯絡資訊與方便的時段，專人將於一個工作天內與您聯繫確認。"
      />

      <section className="container-x py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* 表單 */}
          <div ref={formTop} className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {status !== 'done' ? (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={submit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <FormStep no="01" title="聯絡資訊" />
                  <div className="grid gap-x-8 md:grid-cols-2">
                    <Field label="姓名" required error={err('name')} name="name" className="md:col-span-2">
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => set('name', e.target.value)}
                        onBlur={() => blur('name')}
                        placeholder="王小明"
                        className={inputCls(err('name'))}
                      />
                    </Field>
                    <Field label="聯絡電話" required error={err('phone')} name="phone">
                      <input
                        id="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        onBlur={() => blur('phone')}
                        placeholder="0912-345-678"
                        className={inputCls(err('phone'))}
                      />
                    </Field>
                    <Field label="Email" required error={err('email')} name="email">
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => set('email', e.target.value)}
                        onBlur={() => blur('email')}
                        placeholder="name@example.com"
                        className={inputCls(err('email'))}
                      />
                    </Field>
                  </div>

                  <FormStep no="02" title="感興趣的房型" />
                  <Field error={err('type')} name="type" group>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="radiogroup" aria-label="感興趣的房型">
                      {unitTypes.map((t) => (
                        <Chip
                          key={t}
                          active={values.type === t}
                          onClick={() => {
                            setTouched((s) => ({ ...s, type: true }))
                            set('type', t)
                          }}
                        >
                          {t}
                        </Chip>
                      ))}
                    </div>
                  </Field>

                  <FormStep no="03" title="預約日期與時段" />
                  <div className="grid gap-x-8 md:grid-cols-2">
                    <Field label="預約日期" required error={err('date')} name="date" hint="可預約 60 天內，全年無休">
                      <input
                        id="date"
                        type="date"
                        min={today}
                        max={maxDate}
                        value={values.date}
                        onChange={(e) => {
                          setTouched((s) => ({ ...s, date: true }))
                          set('date', e.target.value)
                        }}
                        onBlur={() => blur('date')}
                        className={`${inputCls(err('date'))} ${values.date ? '' : 'text-taupe'}`}
                      />
                    </Field>
                    <Field label="預約時段" required error={err('slot')} name="slot" group>
                      <div className="mt-3 grid gap-2" role="radiogroup" aria-label="預約時段">
                        {timeSlots.map((s) => {
                          const disabled = disabledSlot(s)
                          return (
                            <Chip
                              key={s.label}
                              active={values.slot === s.label}
                              disabled={disabled}
                              onClick={() => {
                                setTouched((t) => ({ ...t, slot: true }))
                                set('slot', s.label)
                              }}
                            >
                              <span className="font-serif text-base tracking-[0.1em]">{s.label}</span>
                              {disabled && <span className="ml-2 text-[10px]">已過時段</span>}
                            </Chip>
                          )
                        })}
                      </div>
                    </Field>
                  </div>

                  <Field label="備註（選填）" name="note">
                    <textarea
                      id="note"
                      rows={3}
                      value={values.note}
                      onChange={(e) => set('note', e.target.value)}
                      placeholder="例如：希望了解車位規劃、與家人同行共 3 位"
                      className={`${inputCls(false)} resize-none`}
                    />
                  </Field>

                  <div data-field="agree" className="mt-10">
                    <label className="flex cursor-pointer items-start gap-4 text-sm leading-7 tracking-[0.05em] text-taupe-dark">
                      <span
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                          values.agree ? 'border-graphite bg-graphite text-ivory' : err('agree') ? 'border-red-700/70' : 'border-taupe'
                        }`}
                      >
                        {values.agree && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={values.agree}
                        onChange={(e) => {
                          setTouched((t) => ({ ...t, agree: true }))
                          set('agree', e.target.checked)
                        }}
                      />
                      我已閱讀並同意，ÉLAN RESIDENCE 於提供賞屋服務之目的範圍內，蒐集與使用上述個人資料。
                    </label>
                    <ErrorText msg={err('agree')} />
                  </div>

                  <button type="submit" disabled={status === 'sending'} className="btn-gold group mt-12 w-full !py-5 disabled:opacity-70 sm:w-auto sm:!px-14">
                    {status === 'sending' ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border border-graphite/30 border-t-graphite" />
                        送出中
                      </>
                    ) : (
                      <>
                        確認預約
                        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                  <p className="mt-4 text-xs tracking-[0.08em] text-taupe">※ 本表單為作品集展示，送出後不會傳送任何資料。</p>
                </motion.form>
              ) : (
                <Success key="done" values={values} onReset={reset} />
              )}
            </AnimatePresence>
          </div>

          {/* 資訊 */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="relative overflow-hidden bg-graphite p-8 text-ivory md:p-10">
                  <img src={img('amen-lounge')} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
                  <div className="relative">
                    <p className="eyebrow text-champagne">Sales Gallery</p>
                    <h2 className="mt-4 text-2xl font-light tracking-[0.25em]">接待會館</h2>
                    <dl className="mt-10 space-y-6 text-sm">
                      <div>
                        <dt className="text-xs tracking-[0.25em] text-ivory/50">地址</dt>
                        <dd className="mt-2 leading-7 tracking-[0.08em]">{contact.address}</dd>
                      </div>
                      <div>
                        <dt className="text-xs tracking-[0.25em] text-ivory/50">開放時間</dt>
                        <dd className="mt-2 leading-7 tracking-[0.08em]">{contact.hours}</dd>
                      </div>
                      <div>
                        <dt className="text-xs tracking-[0.25em] text-ivory/50">賞屋專線</dt>
                        <dd className="mt-2">
                          <a href={contact.phoneHref} className="flex items-center gap-3 font-serif text-3xl tracking-wider text-champagne-light">
                            <Phone className="h-5 w-5" />
                            {contact.phone}
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <ul className="mt-8 space-y-4 text-sm leading-7 tracking-[0.06em] text-taupe-dark">
                  {['一比一實品樣品屋完整導覽', '建材設備實體展示', '專人一對一說明，約 60 – 90 分鐘', '會館備有來賓停車位'].map((t) => (
                    <li key={t} className="flex items-center gap-4">
                      <span className="h-px w-5 bg-champagne-deep" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

/* ───────── 表單小元件 ───────── */

const inputCls = (error) =>
  `w-full border-0 border-b bg-transparent px-0 py-3 text-base tracking-[0.06em] text-graphite outline-none transition-colors duration-300 placeholder:text-taupe/70 focus:border-champagne-deep ${
    error ? 'border-red-700/60' : 'border-sand'
  }`

function FormStep({ no, title }) {
  return (
    <div className="mb-2 mt-14 flex items-center gap-4 first:mt-0">
      <span className="font-serif text-sm text-champagne-deep">{no}</span>
      <span className="text-lg tracking-[0.25em] text-graphite">{title}</span>
      <span className="h-px flex-1 bg-sand" />
    </div>
  )
}

function Field({ label, required, error, hint, name, children, className = '', group = false }) {
  const Tag = group ? 'div' : 'label'
  return (
    <div data-field={name} className={`mt-6 block ${className}`}>
      <Tag htmlFor={group ? undefined : name} className="block">
        {label && (
          <span className="text-xs tracking-[0.25em] text-taupe-dark">
            {label}
            {required && <span className="ml-1 text-champagne-deep">*</span>}
          </span>
        )}
      </Tag>
      {children}
      {hint && !error && <p className="mt-2 text-xs tracking-[0.08em] text-taupe">{hint}</p>}
      <ErrorText msg={error} />
    </div>
  )
}

function ErrorText({ msg }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-2 text-xs tracking-[0.08em] text-red-800/80"
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

function Chip({ active, disabled, onClick, children }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      disabled={disabled}
      onClick={onClick}
      className={`flex items-center justify-center border px-4 py-3 text-sm tracking-[0.15em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-35 ${
        active ? 'border-graphite bg-graphite text-ivory' : 'border-sand text-graphite hover:border-taupe'
      }`}
    >
      {children}
    </button>
  )
}

function Success({ values, onReset }) {
  const rows = [
    ['姓名', values.name],
    ['電話', values.phone],
    ['Email', values.email],
    ['房型', values.type],
    ['日期', formatDate(values.date)],
    ['時段', values.slot],
  ]
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} role="status">
      <motion.span
        className="flex h-16 w-16 items-center justify-center rounded-full border border-champagne-deep text-champagne-deep"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
      >
        <Check className="h-7 w-7" />
      </motion.span>
      <p className="eyebrow mt-10 text-champagne-deep">Thank You</p>
      <h2 className="mt-4 text-3xl font-light tracking-[0.2em] text-graphite md:text-4xl">已收到您的預約</h2>
      <p className="mt-6 max-w-lg text-[15px] leading-8 tracking-[0.06em] text-taupe-dark">
        {values.name} 您好，感謝您對 ÉLAN RESIDENCE 的青睞。專人將於一個工作天內致電與您確認賞屋細節，期待與您相見。
      </p>
      <dl className="mt-10 border-t border-graphite">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-6 border-b border-sand py-4 text-sm">
            <dt className="tracking-[0.25em] text-taupe-dark">{k}</dt>
            <dd className="text-right tracking-[0.08em] text-graphite">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link to="/" className="btn-gold">
          返回首頁
        </Link>
        <button type="button" onClick={onReset} className="btn-outline-dark">
          重新預約
        </button>
      </div>
    </motion.div>
  )
}
