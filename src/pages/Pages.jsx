import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { projects, shot, shots, services, steps, CATS, UPWORK } from '../data'
import { Reveal, Split, Hire, Idx, CTABand, easeOut, ease } from '../components/Bits'

function PageHead({ crumb, title, outline, text, children }) {
  return (
    <header className="phead wrap">
      <motion.div className="crumbs mono" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}><a href="#home">Home</a><span>/</span><span className="red">{crumb}</span></motion.div>
      <h1 className="ptitle" data-inspect={'Page title · ' + crumb}>
        {[title, outline].filter(Boolean).map((t, i) => (
          <span key={i} style={{ display: 'block', overflow: 'hidden' }}>
            <motion.span className={i ? 'o' : ''} style={{ display: 'block' }} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: .15 + i * .12, ease: easeOut }}>{t}</motion.span>
          </span>
        ))}
      </h1>
      <motion.div className="phead-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45, duration: .8, ease: easeOut }}>
        <p>{text}</p>
        <div>{children}</div>
      </motion.div>
    </header>
  )
}

/* ---------------- Case studies list ---------------- */
export function Work() {
  const list = projects.filter(p => p.featured)
  return (
    <>
      <PageHead crumb="Case Studies" title="CASE" outline="STUDIES" text={`A closer look at ${list.length} products: what each one is, what I designed and the screens behind it.`}>
        <div className="chips"><span className="chip"><b>{String(list.length).padStart(2, '0')}</b> Case studies</span><span className="chip"><b>{projects.length}</b> Projects total</span></div>
      </PageHead>
      <div className="wrap">
        <div className="cs-list">
          {list.map((p, i) => (
            <Reveal key={p.id}>
              <a className="csr" href={'#project-' + p.id} data-inspect={'Case study · ' + p.name}>
                <div className="csr-img"><img src={shot(p, 1)} alt={p.name + ' preview'} loading="lazy" /></div>
                <div className="csr-body">
                  <div className="csr-num"><b>{String(i + 1).padStart(2, '0')}</b><span className="mono muted">/ {String(list.length).padStart(2, '0')}</span></div>
                  <span className="mono red">{p.industry}</span>
                  <h3>{p.name}</h3>
                  <p>{p.tagline}</p>
                  <div className="chips">{p.scope.map(s => <span key={s} className="chip">{s}</span>)}</div>
                  <div className="meta">
                    <div><b>{p.type}</b><span className="mono">Project type</span></div>
                    <div><b>{p.platform}</b><span className="mono">Platform</span></div>
                    <div><b>{p.tool || 'Figma'}</b><span className="mono">Tool</span></div>
                  </div>
                  <span className="btn primary sm" style={{ alignSelf: 'flex-start' }}>Read case study <span className="arr">→</span></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="ctas" style={{ justifyContent: 'center', marginTop: 40 }}><a className="btn" href="#projects">See all {projects.length} projects <span className="arr">→</span></a></div>
        <CTABand />
      </div>
    </>
  )
}

/* ---------------- Case study detail ---------------- */
export function CaseStudy({ id }) {
  const i = projects.findIndex(p => p.id === id)
  const p = projects[i] || projects[0]
  const next = projects[(i + 1) % projects.length]
  const imgs = shots(p)
  const { scrollYProgress } = useScroll()
  const coverY = useTransform(scrollYProgress, [0, .4], ['0%', '8%'])
  return (
    <>
      <header className="phead wrap">
        <div className="crumbs mono"><a href="#home">Home</a><span>/</span><a href="#work">Case Studies</a><span>/</span><span className="red">{p.name}</span></div>
        <Split as="h1" className="ptitle" text={p.name} play={true} />
        <motion.div className="phead-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .8, ease: easeOut }}>
          <p>{p.tagline}</p>
          <div className="ctas" style={{ marginTop: 0 }}>
            {p.proto && <a className="btn primary" href={p.proto} target="_blank" rel="noopener">{p.protoLabel || 'View prototype'} <span className="arr">↗</span></a>}
            <Hire className="btn">Start a similar project</Hire>
          </div>
        </motion.div>
      </header>
      <div className="wrap">
        <motion.div className="cover" data-inspect={'Cover · ' + p.name} initial={{ clipPath: 'inset(12% 6% 12% 6% round 14px)' }} animate={{ clipPath: 'inset(0% 0% 0% 0% round 10px)' }} transition={{ duration: 1.2, delay: .2, ease }}>
          <motion.img src={imgs[0]} alt={p.name + ' main screen'} style={{ y: coverY }} />
        </motion.div>
        <div className="meta3">
          {[['Industry', p.industryList], ['Project type', [p.type, p.platform]], ['Services', p.scope.slice(0, 3)]].map(([h, l], k) => (
            <Reveal key={h} className="mb" delay={k * .08}><span className="mono muted">{h}</span><ul>{l.map((x, j) => <li key={x}>{x}<span>{String(j + 1).padStart(2, '0')}</span></li>)}</ul></Reveal>
          ))}
        </div>

        <section className="sec">
          <Idx n={1} total={2} name="OVERVIEW" />
          <div className="split">
            <Split className="big" as="h2" text={p.headline} />
            <Reveal className="txt"><p>{p.desc}</p><p>{p.desc2}</p></Reveal>
          </div>
          <div className="two">
            <Reveal className="box"><span className="mono red">The brief</span><h3>What it needed</h3><p>{p.challenge}</p></Reveal>
            <Reveal className="box" delay={.1}><span className="mono red">What I delivered</span><h3>How I helped</h3><ul className="ticks">{p.scope.map(s => <li key={s}>{s}</li>)}</ul></Reveal>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <Idx n={2} total={2} name="SCREENS" />
          <Split className="h2" text="Inside The *Design" />
          <div className="gallery">
            {imgs.slice(1).map((src, k) => (
              <Reveal key={src} className="g" y={60}><img src={src} alt={`${p.name} screen ${k + 2}`} loading="lazy" /></Reveal>
            ))}
          </div>
          {p.proto && <Reveal className="proto-band">
            <div><span className="mono red">{p.protoLabel ? 'All screens' : 'Live Figma prototype'}</span><h3>{p.protoLabel ? `See every ${p.name} screen` : `Click through the full ${p.name} design`}</h3></div>
            <div className="ctas" style={{ marginTop: 0 }}><a className="btn primary" href={p.proto} target="_blank" rel="noopener">{p.protoLabel || 'Open prototype'} <span className="arr">↗</span></a><Hire className="btn">Hire me</Hire></div>
          </Reveal>}
        </section>

        <a className="next" href={'#project-' + next.id} data-inspect="Next project">
          <span className="mono">Next project →</span>
          <h3>{next.name}</h3>
        </a>
        <CTABand />
      </div>
    </>
  )
}

/* ---------------- Quick projects + modal ---------------- */
function Modal({ list, index, onClose, setIndex }) {
  const p = list[index]
  const imgs = shots(p)
  const [k, setK] = useState(0)
  const close = useRef(null)
  useEffect(() => { const from = document.activeElement; close.current?.focus(); return () => from?.focus?.({ preventScroll: true }) }, [])
  useEffect(() => setK(0), [index])
  useEffect(() => {
    const key = e => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') setK(v => (v + 1) % imgs.length); if (e.key === 'ArrowLeft') setK(v => (v - 1 + imgs.length) % imgs.length) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [imgs.length])
  return (
    <motion.div className="modal-bg" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} data-lenis-prevent>
      <motion.div className="modal" role="dialog" aria-modal="true" aria-label={p.name} onClick={e => e.stopPropagation()} initial={{ y: 60, scale: .96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: .5, ease: easeOut }}>
        <div className="m-left">
          <div className="m-stage">
            <AnimatePresence mode="popLayout">
              <motion.img key={imgs[k]} src={imgs[k]} alt={`${p.name} screen ${k + 1}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: .4 }} />
            </AnimatePresence>
            {imgs.length > 1 && <><button className="m-nav l" type="button" aria-label="Previous image" onClick={() => setK((k - 1 + imgs.length) % imgs.length)}>←</button><button className="m-nav r" type="button" aria-label="Next image" onClick={() => setK((k + 1) % imgs.length)}>→</button></>}
            <span className="m-count mono">{k + 1} / {imgs.length}</span>
          </div>
          <div className="m-thumbs">{imgs.map((s, j) => <button key={s} type="button" className={j === k ? 'on' : ''} onClick={() => setK(j)} aria-label={'Show image ' + (j + 1)}><img src={s} alt="" /></button>)}</div>
        </div>
        <div className="m-right">
          <button ref={close} className="x" type="button" onClick={onClose} aria-label="Close">✕</button>
          <span className="chip" style={{ alignSelf: 'flex-start' }}><span className="dot" style={{ background: 'var(--accent-t)', boxShadow: 'none' }} />Project · {String(index + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</span>
          <h3>{p.name}</h3>
          <div className="tl">{p.short}</div>
          <p>{p.tagline}</p>
          <div className="m-meta">
            <div><span className="mono">Scope</span><div className="chips">{p.scope.map(s => <span key={s} className="chip">{s}</span>)}</div></div>
            <div><span className="mono">Industry</span><b style={{ fontWeight: 600 }}>{p.industry}</b></div>
            <div><span className="mono">Type</span><b style={{ fontWeight: 600 }}>{p.type} · {p.platform}</b></div>
          </div>
          <div className="m-actions">
            {p.proto && <a className="btn primary" href={p.proto} target="_blank" rel="noopener">{p.protoLabel || 'Open Figma prototype'} <span className="arr">↗</span></a>}
            <a className="btn" href={'#project-' + p.id} onClick={onClose}>Full project page <span className="arr">→</span></a>
            <Hire className="btn">Start a similar project</Hire>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <button className="dbtn" type="button" onClick={() => setIndex((index - 1 + list.length) % list.length)}>← Prev project</button>
              <button className="dbtn" type="button" onClick={() => setIndex((index + 1) % list.length)}>Next project →</button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Projects({ lenis }) {
  const [cat, setCat] = useState('All')
  const [view, setView] = useState('list')
  const [open, setOpen] = useState(-1)
  const list = useMemo(() => projects.filter(p => cat === 'All' || p.type === cat), [cat])
  useEffect(() => { if (open >= 0) lenis?.stop(); else lenis?.start() }, [open])
  return (
    <>
      <PageHead crumb="Projects" title="ALL" outline="PROJECTS" text="Websites, web apps, dashboards and mobile apps. Click any project to browse its screens and open the live Figma prototype.">
        <div className="chips"><span className="chip"><b>{projects.length}</b> Projects</span><span className="chip"><b>Figma</b> Prototypes</span></div>
      </PageHead>
      <div className="wrap">
        <div className="qp-bar">
          <div className="chips" role="group" aria-label="Filter by type">
            {['All', ...CATS].map(c => <button key={c} type="button" className={'chip' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c} <b>{c === 'All' ? projects.length : projects.filter(p => p.type === c).length}</b></button>)}
          </div>
          <div className="seg" role="group" aria-label="View"><button type="button" className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}>List</button><button type="button" className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')}>Grid</button></div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={cat + view} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .35 }}>
            {view === 'list' ? (
              <div className="qp-list">
                {list.map((p, i) => (
                  <div key={p.id} className="qp" data-inspect={'Project · ' + p.name}>
                    <Reveal className="qp-info">
                      <span className="mono muted">{String(i + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</span>
                      <h3>{p.name}</h3>
                      <div className="tl">{p.short}</div>
                      <p>{p.tagline}</p>
                      <div className="chips">{[p.type, p.industry, ...p.scope.slice(0, 2)].map(s => <span key={s} className="chip">{s}</span>)}</div>
                      <div className="ctas" style={{ marginTop: 8 }}><button className="btn primary sm" type="button" onClick={() => setOpen(i)}>View project <span className="arr">↗</span></button>{p.proto && <a className="btn sm" href={p.proto} target="_blank" rel="noopener">{p.protoLabel ? 'Screens' : 'Prototype'} <span className="arr">↗</span></a>}</div>
                    </Reveal>
                    <Reveal className="qp-imgs" delay={.1} onClick={() => setOpen(i)}>
                      {shots(p).slice(0, 3).map((s, j) => <div key={s} className="im"><img src={s} alt={j ? '' : p.name + ' preview'} loading="lazy" /></div>)}
                    </Reveal>
                  </div>
                ))}
              </div>
            ) : (
              <div className="qp-grid">
                {list.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 3) * .06}>
                    <button className="qg" type="button" onClick={() => setOpen(i)} data-inspect={'Project · ' + p.name}>
                      <div className="im"><img src={shot(p, 1)} alt={p.name + ' preview'} loading="lazy" /></div>
                      <div className="b"><span className="mono red">{p.type}</span><h3>{p.name}</h3><span className="t">{p.short}</span></div>
                    </button>
                  </Reveal>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <CTABand />
      </div>
      <AnimatePresence>{open >= 0 && <Modal list={list} index={open} setIndex={setOpen} onClose={() => setOpen(-1)} />}</AnimatePresence>
    </>
  )
}

/* ---------------- Services ---------------- */
export function Services() {
  return (
    <>
      <PageHead crumb="Services" title="WHAT" outline="I DO" text={`${services.length} design services, one designer. What each one is, why it matters and what you get.`}>
        <Hire>Start on Upwork</Hire>
      </PageHead>
      <div className="wrap">
        <div className="svc-index">{services.map((s, i) => <a key={s.id} href={'#svc-' + s.id} onClick={e => { e.preventDefault(); document.getElementById('svc-' + s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}><b>{s.name}</b><span className="mono">{String(i + 1).padStart(2, '0')}</span></a>)}</div>
        <div style={{ marginTop: 40 }}>
          {services.map((s, i) => {
            const ex = projects.find(p => p.id === s.example) || projects[i]
            return (
              <section key={s.id} id={'svc-' + s.id} className="svc" style={{ scrollMarginTop: 90 }}>
                <Reveal className="svc-l">
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.name}</h3>
                  <p>{s.long}</p>
                  <div className="box" style={{ marginTop: 8 }}><span className="mono red">Why it matters</span><p>{s.why}</p></div>
                  <div className="ctas"><Hire>Start this project</Hire></div>
                </Reveal>
                <div className="svc-r">
                  <Reveal className="mock" delay={.1}><img src={shot(ex, 1)} alt={'Example: ' + ex.name} loading="lazy" /></Reveal>
                  <Reveal className="box" delay={.15}>
                    <h4>You get</h4><ul className="ticks">{s.get.map(g => <li key={g}>{g}</li>)}</ul>
                    <h4 style={{ marginTop: 8 }}>Tools</h4><div className="chips">{s.tools.map(t => <span key={t} className="chip">{t}</span>)}</div>
                    <a className="mono muted" href={'#project-' + ex.id} style={{ textDecoration: 'none', marginTop: 6 }}>Example project: <span className="red">{ex.name} →</span></a>
                  </Reveal>
                </div>
              </section>
            )
          })}
        </div>
        <CTABand />
      </div>
    </>
  )
}

/* ---------------- Process ---------------- */
export function Process() {
  return (
    <>
      <PageHead crumb="Process" title="HOW I" outline="WORK" text="From the first message to the final handoff: what happens at every step, what I need from you and the tools behind it.">
        <Hire>Start a project</Hire>
      </PageHead>
      <div className="wrap">
        <div className="steps-strip">{steps.map((s, i) => <a key={s.t} href={'#step-' + i} onClick={e => { e.preventDefault(); document.getElementById('step-' + i)?.scrollIntoView({ behavior: 'smooth' }) }}><b>{String(i + 1).padStart(2, '0')}</b><span>{s.t}</span></a>)}</div>
        <div style={{ marginTop: 40 }}>
          {steps.map((s, i) => (
            <section key={s.t} id={'step-' + i} className="pstep" style={{ scrollMarginTop: 90 }}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <Reveal>
                <span className="mono red">{s.t}</span>
                <h3>{s.h}</h3>
                <p>{s.d}</p>
              </Reveal>
              <Reveal className="box" delay={.1}>
                <h4>What happens</h4><ul>{s.happens.map(x => <li key={x}>{x}</li>)}</ul>
                <h4>Your part</h4><p>{s.you}</p>
                {s.tools && <><h4>Tools</h4><div className="chips">{s.tools.map(t => <span key={t} className="chip">{t}</span>)}</div></>}
              </Reveal>
            </section>
          ))}
        </div>
        <CTABand />
      </div>
    </>
  )
}

/* ---------------- Reviews ---------------- */
export function Reviews() {
  return (
    <>
      <PageHead crumb="Reviews" title="CLIENT" outline="REVIEWS" text="My client feedback lives on Upwork, where every review comes from a verified contract. Read them on my profile.">
        <Hire>Read reviews on Upwork</Hire>
      </PageHead>
      <div className="wrap">
        <div className="rv-hero">
          <Reveal className="rv-card red" data-inspect="Upwork reviews">
            <span className="mono">Verified on Upwork</span>
            <h3>Every review is from a real, paid contract.</h3>
            <p>Upwork only lets clients leave feedback after a contract ends, so what you read there is what my clients actually said.</p>
            <div className="ctas" style={{ marginTop: 6 }}><a className="btn" href={UPWORK} target="_blank" rel="noopener">Open my Upwork profile <span className="arr">↗</span></a></div>
          </Reveal>
          <Reveal className="rv-card" delay={.1}>
            <span className="mono red">What clients get</span>
            <h3>Working with me</h3>
            <ul className="ticks" style={{ gridTemplateColumns: '1fr' }}>
              <li>Clear updates on every step of the design</li>
              <li>Organised, dev-ready Figma files</li>
              <li>Fast replies and quick turnarounds</li>
              <li>Revisions until the design feels right</li>
            </ul>
          </Reveal>
        </div>
        <CTABand />
      </div>
    </>
  )
}
