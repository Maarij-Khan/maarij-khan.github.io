import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate, AnimatePresence } from 'framer-motion'
import { UPWORK, projects } from '../data'
import { swarm } from './Overlays'

export const ease = [0.7, 0, 0.2, 1]
export const easeOut = [0.16, 1, 0.3, 1]

/* Section reveal: content stays readable at rest (starts at 25% opacity), lifts in on view */
export function Reveal({ children, delay = 0, y = 40, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: .25, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .12 }} transition={{ duration: .9, delay, ease: easeOut }} {...rest}>
      {children}
    </M>
  )
}

/* Word-by-word masked rise */
export function Split({ text, as = 'h2', className, delay = 0, play, ...rest }) {
  const T = motion[as]
  const words = text.split(' ')
  const star = words.findIndex(w => w.startsWith('*'))   // highlight from * to the end
  const anim = play === undefined ? { whileInView: 'show', viewport: { once: true, amount: .4 } } : { animate: play ? 'show' : 'hide' }
  return (
    <T className={className} initial="hide" {...anim} {...rest}
      variants={{ show: { transition: { staggerChildren: .06, delayChildren: delay } } }}>
      {words.map((w, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '.06em', marginBottom: '-.06em' }}>
          <motion.span style={{ display: 'inline-block' }} variants={{ hide: { y: '105%' }, show: { y: 0, transition: { duration: .8, ease: easeOut } } }}>
            {star >= 0 && i >= star ? <em>{w.replace('*', '')}</em> : w}
          </motion.span>{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </T>
  )
}

export function Counter({ to, suffix = '', pad = 0, play = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(to)
  useEffect(() => {
    if (!inView || !play) return
    const c = animate(0, to, { duration: 1.6, ease: easeOut, onUpdate: x => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, play, to])
  return <span ref={ref}>{String(v).padStart(pad, '0')}{suffix}</span>
}

export function Hire({ children = 'Hire me on Upwork', className = 'btn primary', ...rest }) {
  return <a className={className} href={UPWORK} target="_blank" rel="noopener" data-inspect="CTA · Upwork" {...rest}>{children} <span className="arr">↗</span></a>
}

export function Idx({ n, total = 5, name }) {
  return <div className="idx mono">//{String(n).padStart(2, '0')}.00 SEC_{name} <b>INDEX [{String(n).padStart(2, '0')} / {String(total).padStart(2, '0')}]</b></div>
}

export function Nav({ route, onMenu }) {
  const links = [['home', 'Home'], ['work', 'Case Studies'], ['projects', 'Projects'], ['services', 'Services'], ['process', 'Process'], ['reviews', 'Reviews']]
  const cur = route.startsWith('project-') ? 'work' : route
  return (
    <motion.nav className="nav" aria-label="Main" initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: .9, delay: .2, ease: easeOut }}>
      <div className="nav-in">
        <a className="logo" href="#home" aria-label="Home">M</a>
        {links.map(([k, l]) => <a key={k} className={'lnk' + (cur === k ? ' on' : '') + (k === 'reviews' || k === 'process' ? ' hide-md' : '')} href={'#' + k}>{l}</a>)}
        <span className="status mono"><span className="dot" />Available</span>
        <Hire className="btn primary sm cta">Start a project</Hire>
        <button className="burger" type="button" aria-label="Open menu" onClick={onMenu}><i /></button>
      </div>
    </motion.nav>
  )
}

export function Menu({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const key = e => e.key === 'Escape' && onClose()
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [open])
  const links = [['home', 'Home'], ['work', 'Case Studies'], ['projects', 'Projects'], ['services', 'Services'], ['process', 'Process'], ['reviews', 'Reviews']]
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="menu" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .6, ease }}>
          <button className="close mono" type="button" onClick={onClose}>Close ✕</button>
          {links.map(([k, l], i) => (
            <motion.a key={k} href={'#' + k} onClick={onClose} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .2 + i * .05, duration: .6, ease: easeOut }}>
              {l}<sup>{String(i + 1).padStart(2, '0')}</sup>
            </motion.a>
          ))}
          <div style={{ marginTop: 20 }}><Hire /></div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const WORDS = ['Web apps', 'Dashboards', 'SaaS products', 'Mobile apps', 'Wireframes', 'Design systems', 'Portfolio']

export function Loader({ run, onReveal, onDone }) {
  const [n, setN] = useState(0)
  const [phase, setPhase] = useState('count')
  useEffect(() => {
    if (!run) return
    setN(0); setPhase('count'); swarm.mode = 'load'
    const c = animate(0, 100, { duration: 1.2, ease: [0.45, 0, 0.2, 1], onUpdate: v => setN(Math.round(v)) })
    const t1 = setTimeout(() => { setPhase('open'); swarm.mode = 'burst'; onReveal?.() }, 1350)
    const t2 = setTimeout(() => { swarm.mode = 'free' }, 1900)
    const t3 = setTimeout(() => { setPhase('done'); onDone?.() }, 2400)
    return () => { c.stop(); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [run])
  if (phase === 'done') return null
  const open = phase === 'open'
  const w = WORDS[Math.min(WORDS.length - 1, Math.floor(n / (100 / WORDS.length)))]
  return (
    <div className="loader" aria-hidden="true">
      <motion.div className="panel top" animate={{ y: open ? '-101%' : 0 }} transition={{ duration: 1, ease }} />
      <motion.div className="panel bot" animate={{ y: open ? '101%' : 0 }} transition={{ duration: 1, ease }} />
      <motion.div className="center" animate={{ opacity: open ? 0 : 1, scale: open ? .92 : 1 }} transition={{ duration: .45 }}>
        <div className="ld">
          <div className="ld-box"><i /><i /><i /><i />M</div>
          <div className="ld-count">{String(n).padStart(3, '0')}</div>
          <div className="ld-bar"><motion.span style={{ scaleX: n / 100 }} /></div>
          <div className="ld-row mono">
            <span>Loading</span>
            <div className="ld-words">
              <AnimatePresence mode="popLayout">
                <motion.div key={w} initial={{ y: 16 }} animate={{ y: 0 }} exit={{ y: -16 }} transition={{ duration: .3 }}>{w}_</motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function CTABand() {
  const pills = [['Web apps', '6%', '22%'], ['Dashboards', '8%', '70%'], ['Mobile apps', '82%', '18%'], ['SaaS products', '80%', '72%']]
  return (
    <Reveal className="cta-band">
      <div className="pills" aria-hidden="true">
        {pills.map(([t, x, y], i) => (
          <motion.span key={t} style={{ left: x, top: y }} animate={{ y: [0, -10, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}>{t}</motion.span>
        ))}
      </div>
      <span className="eyebrow mono">Let's work together</span>
      <Split className="" as="h2" text="Let's Design Something *Extraordinary." />
      <p>Send one message on Upwork with what you're building. I'll reply with a clear plan and first designs fast.</p>
      <div className="ctas"><Hire>Start your project</Hire><a className="btn" href="#projects">See my work <span className="arr">→</span></a></div>
    </Reveal>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-grid">
        <div>
          <a className="logo" href="#home" aria-label="Home">M</a>
          <p>Maarij Khan, Senior UI/UX & Product Designer for web apps, dashboards, SaaS products and mobile apps.</p>
          <div style={{ marginTop: 16 }}><Hire className="btn sm">View Upwork profile</Hire></div>
        </div>
        <div><h4>Pages</h4>{[['home', 'Home'], ['work', 'Case Studies'], ['projects', 'Projects'], ['services', 'Services'], ['process', 'Process'], ['reviews', 'Reviews']].map(([k, l]) => <a key={k} href={'#' + k}>{l}</a>)}</div>
        <div><h4>Services</h4>{['Web App Design', 'Dashboard Design', 'SaaS Product Design', 'Mobile App Design', 'Websites & Landing Pages', 'Wireframes & Design Systems'].map(s => <a key={s} href="#services">{s}</a>)}</div>
        <div><h4>Featured</h4>{projects.filter(p => p.featured).slice(0, 6).map(p => <a key={p.id} href={'#project-' + p.id}>{p.name}</a>)}</div>
      </div>
      <div className="foot-name" aria-hidden="true">MAARIJ KHAN</div>
      <div className="foot-bot mono"><span>© 2026 Maarij Khan · All rights reserved</span><a href="#home">Back to top ↑</a></div>
    </footer>
  )
}
