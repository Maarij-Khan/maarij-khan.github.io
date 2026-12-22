import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import Lenis from 'lenis'
import { projects } from './data'
import { swarm, Swarm, Inspector, Dock } from './components/Overlays'
import { Nav, Menu, Loader, Footer, ease } from './components/Bits'
import Home from './pages/Home'
import { Work, CaseStudy, Projects, Services, Process, Reviews } from './pages/Pages'

const ROUTES = ['home', 'work', 'projects', 'services', 'process', 'reviews']
const parse = () => {
  const h = (location.hash || '').replace('#', '')
  if (h.startsWith('project-') || ROUTES.includes(h)) return h
  return 'home'
}

const NAME = 'Maarij Khan'
const TITLES = { work: 'Case Studies', projects: 'Projects', services: 'Services', process: 'Process', reviews: 'Reviews' }
const titleFor = r => {
  const t = TITLES[r] || projects.find(p => 'project-' + p.id === r)?.name
  return t ? `${t} | ${NAME}` : `${NAME} | Senior UI/UX & Product Designer`
}
/* The intro plays once per visit, and never in front of a shared project link */
const introSeen = () => { try { return sessionStorage.getItem('intro') === '1' } catch { return false } }

export default function App() {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const [route, setRoute] = useState(parse)
  const [shown, setShown] = useState(parse)
  const [intro, setIntro] = useState(0)          // bump to replay
  const [skip] = useState(() => reduce || introSeen() || parse() !== 'home')
  const [play, setPlay] = useState(skip)       // hero animations
  const [loading, setLoading] = useState(!skip)
  const [inspect, setInspect] = useState(true)
  const [menu, setMenu] = useState(false)
  const lenisRef = useRef(null)
  const wipe = useAnimationControls()
  const wipe2 = useAnimationControls()

  useEffect(() => { if (skip) swarm.mode = 'free' }, [])
  useEffect(() => { document.title = titleFor(shown) }, [shown])

  useEffect(() => {
    if (reduce) return
    const l = new Lenis({ lerp: .1, smoothWheel: true })
    lenisRef.current = l
    let raf
    const loop = t => { l.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); l.destroy() }
  }, [])

  useEffect(() => {
    const on = () => {
      const h = (location.hash || '').replace('#', '')
      if (h.startsWith('project-') || ROUTES.includes(h) || h === '') setRoute(parse())
    }
    addEventListener('hashchange', on); return () => removeEventListener('hashchange', on)
  }, [])

  useEffect(() => { if (loading) lenisRef.current?.stop(); else lenisRef.current?.start() }, [loading])

  // page transition: cover -> swap -> reveal
  useEffect(() => {
    if (route === shown) return
    if (reduce) { setShown(route); scrollTo(0, 0); return }
    let alive = true
    ;(async () => {
      wipe2.set({ scaleY: 0, originY: 1 }); wipe.set({ scaleY: 0, originY: 1 })
      wipe2.start({ scaleY: 1, transition: { duration: .5, ease } })
      await wipe.start({ scaleY: 1, transition: { duration: .5, delay: .08, ease } })
      if (!alive) return
      setShown(route)
      lenisRef.current?.scrollTo(0, { immediate: true }); scrollTo(0, 0)
      wipe.set({ originY: 0 }); wipe2.set({ originY: 0 })
      wipe.start({ scaleY: 0, transition: { duration: .55, ease } })
      wipe2.start({ scaleY: 0, transition: { duration: .55, delay: .08, ease } })
    })()
    return () => { alive = false }
  }, [route])

  const replay = () => { setPlay(false); setLoading(true); lenisRef.current?.scrollTo(0, { immediate: true }); setIntro(n => n + 1) }

  let page
  if (shown === 'home') page = <Home play={play} />
  else if (shown === 'work') page = <Work />
  else if (shown === 'projects') page = <Projects lenis={lenisRef.current} />
  else if (shown === 'services') page = <Services />
  else if (shown === 'process') page = <Process />
  else if (shown === 'reviews') page = <Reviews />
  else page = <CaseStudy key={shown} id={shown.replace('project-', '')} />

  return (
    <>
      <div className="bgglow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Swarm reduce={reduce} />
      <Inspector on={inspect} />
      {loading && <Loader key={intro} run onReveal={() => setPlay(true)} onDone={() => { setLoading(false); try { sessionStorage.setItem('intro', '1') } catch {} }} />}
      <motion.div className="wipe b" animate={wipe2} initial={{ scaleY: 0 }} aria-hidden="true" />
      <motion.div className="wipe" animate={wipe} initial={{ scaleY: 0 }} aria-hidden="true" />
      <Nav route={shown} onMenu={() => setMenu(true)} />
      <Menu open={menu} onClose={() => setMenu(false)} />
      <main className="page" key={shown}>
        {page}
        <div className="wrap"><Footer /></div>
      </main>
      <Dock inspect={inspect} setInspect={setInspect} onReplay={replay} reduce={reduce} />
    </>
  )
}
