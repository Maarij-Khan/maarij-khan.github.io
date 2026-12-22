import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { projects, shot, services, tools, faqs, UPWORK } from '../data'
import { Reveal, Split, Counter, Hire, Idx, CTABand, easeOut, ease } from '../components/Bits'

function Hero({ play }) {
  const { scrollY } = useScroll()
  const wordY = useTransform(scrollY, [0, 600], [0, 120])
  const photoY = useTransform(scrollY, [0, 700], [0, -60])
  const st = (d) => ({ initial: { opacity: 0, y: 30 }, animate: play ? { opacity: 1, y: 0 } : {}, transition: { duration: .9, delay: d, ease: easeOut } })
  return (
    <header className="hero wrap">
      <motion.h1 className="word" data-inspect="Wordmark" style={{ y: wordY }} aria-label="Portfolio">
        {'PORTFOLIO'.split('').map((c, i) => (
          <motion.span key={i} initial={{ y: '110%', rotateX: -80 }} animate={play ? { y: 0, rotateX: 0 } : {}} transition={{ duration: 1.1, delay: .05 * i, ease: easeOut }}>{c}</motion.span>
        ))}
      </motion.h1>
      <div className="hero-grid">
        <div>
          <motion.p className="hello" data-inspect="Greeting" {...st(.5)}>Hello, I'm</motion.p>
          <motion.span className="name-tag" data-inspect="Name tag" initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={play ? { clipPath: 'inset(0 0% 0 0)' } : {}} transition={{ duration: .9, delay: .65, ease }}>MAARIJ.</motion.span>
          <motion.div className="role mono" data-inspect="Role" {...st(.85)}><i />Senior UI/UX &amp; Product Designer</motion.div>
          <motion.p className="lead" data-inspect="Intro text" {...st(.95)}>I design <b>web apps, dashboards, SaaS products</b> and <b>mobile apps</b> that people understand at first glance, and hand them to developers ready to build.</motion.p>
          <motion.div className="ctas" {...st(1.05)}>
            <a className="btn primary" href="#work" data-inspect="Primary button">View my work <span className="arr">↓</span></a>
            <Hire className="btn">Hire me</Hire>
          </motion.div>
          <motion.div className="stats" data-inspect="Stats row" {...st(1.15)}>
            <div className="stat"><b><Counter to={projects.length} play={play} />+</b><span className="mono">Projects</span></div>
            <div className="stat"><b><Counter to={4} pad={2} play={play} /></b><span className="mono">Specialties</span></div>
            <div className="stat"><b><Counter to={tools.length} pad={2} play={play} /></b><span className="mono">Design tools</span></div>
          </motion.div>
        </div>
        <motion.div className="portrait" style={{ y: photoY }}>
          <motion.div className="photo" data-inspect="Portrait" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={play ? { clipPath: 'inset(0% 0 0 0)' } : {}} transition={{ duration: 1.2, delay: .35, ease }}>
            <motion.img src="maarij.png" alt="Maarij Khan" initial={{ scale: 1.3 }} animate={play ? { scale: 1 } : {}} transition={{ duration: 1.6, delay: .35, ease: easeOut }} style={{ x: '-50%', transformOrigin: 'bottom center' }} />
          </motion.div>
          <motion.div className="sel" initial={{ opacity: 0, scale: 1.08 }} animate={play ? { opacity: 1, scale: 1 } : {}} transition={{ duration: .6, delay: 1.3, ease: easeOut }}><i /><i /><i /><i /></motion.div>
          <motion.div className="sel-tag mono" initial={{ opacity: 0, y: 10, x: '-50%' }} animate={play ? { opacity: 1, y: 0, x: '-50%' } : {}} transition={{ delay: 1.5 }}><span className="dot" />Designer status: active</motion.div>
        </motion.div>
        <aside className="side">
          {[
            <><span className="mono red">Core focus</span><ul className="spec"><li>Web apps <span className="mono">01</span></li><li>Dashboards <span className="mono">02</span></li><li>Product design <span className="mono">03</span></li><li>Mobile apps <span className="mono">04</span></li></ul></>,
            <><span className="mono red">Main tools</span><h3>Figma · Adobe Illustrator</h3><p>Auto-layout components, variables and clean files your developers can build from.</p></>,
            <><span className="mono red">Now booking</span><h3>Open for new projects</h3><p>Freelance, contract or long-term product work. Remote, worldwide.</p></>
          ].map((c, i) => <motion.div key={i} className="side-card" data-inspect={'Card · ' + ['Focus', 'Tools', 'Availability'][i]} {...st(1.1 + i * .12)}>{c}</motion.div>)}
        </aside>
      </div>
    </header>
  )
}

function Marquee() {
  const a = projects.slice(0, Math.ceil(projects.length / 2)), b = projects.slice(Math.ceil(projects.length / 2))
  const Row = ({ list, rev }) => (
    <div className={'mq-row' + (rev ? ' rev' : '')}>
      {[...list, ...list].map((p, i) => (
        <a key={i} className="mq-card" href={'#project-' + p.id} aria-hidden={i >= list.length} tabIndex={i >= list.length ? -1 : 0}>
          <div className="mq-img"><img src={shot(p, 1)} alt="" loading="lazy" /></div>
          <div className="mq-cap"><b>{p.name}</b><span className="mono">{p.type}</span></div>
        </a>
      ))}
    </div>
  )
  return <div className="marquee" aria-label="Project strip"><Row list={a} /><Row list={b} rev /></div>
}

export function CaseCard({ p, i }) {
  return (
    <Reveal delay={(i % 2) * .1}>
      <a className="cs" href={'#project-' + p.id} data-inspect={'Case study · ' + p.name}>
        <div className="cs-img">
          <span className="cs-tag mono">Case study {String(i + 1).padStart(2, '0')}</span>
          <img src={shot(p, 1)} alt={p.name + ' preview'} loading="lazy" />
          <span className="cs-view">VIEW ↗</span>
        </div>
        <div className="cs-body">
          <div className="cs-top"><span className="mono red">{p.industry}</span><span className="mono muted">{p.type}</span></div>
          <h3>{p.name}</h3>
          <p>{p.tagline}</p>
          <div className="chips">{p.scope.slice(0, 3).map(s => <span key={s} className="chip">{s}</span>)}</div>
        </div>
      </a>
    </Reveal>
  )
}

function Accordion() {
  const [open, setOpen] = useState(0)
  return (
    <div className="acc">
      {services.map((s, i) => (
        <motion.div key={s.id} layout className={'acc-item' + (open === i ? ' on' : '')} onClick={() => setOpen(i)} onKeyDown={e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setOpen(i) } }} role="button" tabIndex={0} aria-expanded={open === i} data-inspect={'Service · ' + s.name}>
          <div className="vt"><span className="mono n">{String(i + 1).padStart(2, '0')}</span><span className="t">{s.name}</span><span className="mono muted">+</span></div>
          {open === i && (
            <motion.div className="acc-body" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25, duration: .5, ease: easeOut }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div className="ic">{String(i + 1).padStart(2, '0')}</div><span className="mono muted">{String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span></div>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <span className="mono muted">What you get</span>
              <ul className="ticks">{s.get.map(g => <li key={g}>{g}</li>)}</ul>
              <a className="btn" href="#services">Explore this service <span className="arr">→</span></a>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  )
}

function Orbit() {
  const pts = tools.map((t, i) => { const a = (i / tools.length) * Math.PI * 2 - Math.PI / 2; return { ...t, x: 50 + Math.cos(a) * 36, y: 50 + Math.sin(a) * 38 } })
  return (
    <div className="orbit" data-inspect="Tool stack">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <ellipse cx="50" cy="50" rx="36" ry="38" fill="none" stroke="var(--line)" strokeWidth=".15" strokeDasharray="1 1" vectorEffect="non-scaling-stroke" />
        {pts.map((p, i) => (
          <g key={i}>
            <line x1="50" y1="50" x2={p.x} y2={p.y} stroke="var(--line-2)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <motion.circle r=".7" fill="var(--red)" initial={{ cx: 50, cy: 50 }} animate={{ cx: [50, p.x], cy: [50, p.y], opacity: [0, 1, 0] }} transition={{ duration: 2.2, repeat: Infinity, delay: i * .35, ease: 'easeInOut' }} />
          </g>
        ))}
      </svg>
      {pts.map((p, i) => (
        <Reveal key={p.name} className="tnode" style={{ left: p.x + '%', top: p.y + '%' }} delay={i * .06} y={20}>
          <motion.div className="ic" style={{ background: p.bg, color: p.fg }} whileHover={{ scale: 1.12, rotate: -6 }}>{p.abbr}</motion.div>
          <span>{p.name}</span>
        </Reveal>
      ))}
      <div className="core"><img src="maarij.png" alt="" /></div>
      <div className="core-lbl mono">Maarij Khan</div>
    </div>
  )
}

function FAQ() {
  const [o, setO] = useState(0)
  return (
    <div className="faq">
      <div>
        <Idx n={5} name="FAQ" />
        <Split className="h2" text="Questions, *Answered." />
        <p className="sub">Anything else? Send me a message on Upwork and I'll reply quickly.</p>
        <div className="ctas"><Hire>Ask on Upwork</Hire></div>
      </div>
      <div>
        {faqs.map((f, i) => (
          <div key={i} className={'fq' + (o === i ? ' open' : '')}>
            <button type="button" onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i}>{f.q}<i>+</i></button>
            <motion.div className="a" initial={false} animate={{ height: o === i ? 'auto' : 0 }} transition={{ duration: .45, ease }}><p>{f.a}</p></motion.div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Home({ play }) {
  const featured = projects.filter(p => p.featured)
  return (
    <>
      <Hero play={play} />
      <Marquee />
      <div className="wrap">
        <section className="sec" id="about">
          <Idx n={1} name="ABOUT" />
          <span className="eyebrow mono">Designer profile</span>
          <Split className="h2" text="Background & *Philosophy" />
          <div className="about">
            <Reveal className="about-text" data-inspect="About text">
              <p>I'm <b>Maarij Khan</b>, a senior UI/UX and product designer. I work on the screens people use every day: <b>web apps, admin dashboards, SaaS platforms, websites and mobile apps</b>.</p>
              <p>My process starts with how a user moves through the product, then turns that into wireframes, a design system and final UI. Every Figma file I deliver is organised with components and clear specs, so developers can build it without guessing.</p>
              <blockquote>"Good product design is invisible. The user should know what to do next without thinking about it."</blockquote>
            </Reveal>
            <div className="kpis">
              {[[projects.filter(p => p.type === 'Website').length, 'Websites'], [projects.filter(p => p.type === 'Web App' || p.type === 'Dashboard').length, 'Web apps & dashboards'], [projects.filter(p => p.type === 'Mobile App').length, 'Mobile apps'], [tools.length, 'Design tools']].map(([n, l], i) => (
                <Reveal key={l} className="kpi" delay={i * .08} data-inspect={'KPI · ' + l}><b><Counter to={n} pad={2} /><small>+</small></b><span className="mono">{l}</span></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="selected">
          <Idx n={2} name="WORK" />
          <div className="sec-head">
            <div><span className="eyebrow mono">Selected work</span><Split className="h2" text="Selected *Work" /><p className="sub">Real products I've designed, from first wireframe to final screens. Open any project to see the full design.</p></div>
            <div className="ctas"><a className="btn primary" href="#work">All case studies <span className="arr">→</span></a><a className="btn" href="#projects">See all projects <span className="arr">→</span></a></div>
          </div>
          <div className="cs-grid">{featured.map((p, i) => <CaseCard key={p.id} p={p} i={i} />)}</div>
        </section>

        <section className="sec" id="services">
          <Idx n={3} name="SERVICES" />
          <div className="sec-head">
            <div><span className="eyebrow mono">What I do</span><Split className="h2" text="Design, Prototype & *Handoff" /></div>
            <p className="sub">The whole product design cycle with one designer, from user flows to developer-ready Figma files.</p>
          </div>
          <Accordion />
        </section>

        <section className="sec" id="how">
          <Idx n={4} name="PROCESS" />
          <div className="sec-head">
            <div><span className="eyebrow mono">How I work</span><Split className="h2" text="Your Complete *Design Partner" /></div>
            <a className="btn" href="#process">See full process <span className="arr">→</span></a>
          </div>
          <div className="how">
            {[['Plan & scope', 'Tell me the goal and deadline. I map the screens, flows and priorities before designing anything.', ['Clear scope', 'Sitemap & user flows']], ['Design & prototype', 'Wireframes first, then high-fidelity UI with regular updates and a clickable Figma prototype.', ['Figma designs', 'Clickable prototype']], ['Handoff & support', 'Organised Figma files with components, specs and states, plus help while your developers build.', ['Dev-ready files', 'Ongoing support']]].map(([t, d, l], i) => (
              <Reveal key={t} className="box" delay={i * .1} data-inspect={'Step · ' + t}>
                <div className="step-n"><b>{String(i + 1).padStart(2, '0')}</b><span className="mono muted">Step {i + 1} / 3</span></div>
                <h3>{t}</h3><p>{d}</p>
                <ul className="ticks" style={{ gridTemplateColumns: '1fr' }}>{l.map(x => <li key={x}>{x}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="sec" id="stack">
          <div style={{ textAlign: 'center' }}>
            <span className="eyebrow mono">Toolkit</span>
            <Split className="h2" text="The Stack Behind *Every Screen" />
            <p className="sub" style={{ margin: '12px auto 0' }}>The tools I use to research, design, prototype and hand off every project.</p>
          </div>
          <Orbit />
        </section>

        <section className="sec" id="faq"><FAQ /></section>
        <CTABand />
      </div>
    </>
  )
}
