import { useEffect, useRef, useState } from 'react'
import { UPWORK } from '../data'

const COLORS = ["#a21df6","#d9c8ff","#7a4dff","#ff6bcb","#b862ff","#f4f0fa","#6b8bff","#e04dff","#8f7bff","#ff9be0","#c79bff","#5cc8ff"]

/* Shared swarm state so the loader can pull cursors to the centre */
export const swarm = { mode: 'load' }

export function Swarm({ reduce }) {
  const ref = useRef(null)
  useEffect(() => {
    if (reduce) return
    const cv = ref.current, ctx = cv.getContext('2d')
    let W = 0, H = 0, raf
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0) }
    size(); addEventListener('resize', size)
    const N = innerWidth < 760 ? 8 : 12
    const cur = Array.from({ length: N }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, c: COLORS[i % COLORS.length], tx: 0, ty: 0, next: 0, ph: Math.random() * 6.28, r: 30 + Math.random() * 60 }))
    let mx = -1, my = -1, last = -1e9
    const mm = e => { mx = e.clientX; my = e.clientY; last = performance.now() }
    addEventListener('mousemove', mm, { passive: true })
    const arrow = (x, y, c, a) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath()
      ctx.moveTo(0, 0); ctx.lineTo(0, 15); ctx.lineTo(4, 11.5); ctx.lineTo(7, 18); ctx.lineTo(9.5, 17); ctx.lineTo(6.6, 10.6); ctx.lineTo(11.5, 10.6); ctx.closePath()
      ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = '#000000'; ctx.stroke(); ctx.restore()
    }
    let fpsT = performance.now(), frames = 0
    const tick = now => {
      const t = now / 1000
      cur.forEach((p, i) => {
        let tx, ty, k
        if (swarm.mode === 'load') { const a = p.ph + t * 2.4, R = 70 + (i % 3) * 14; tx = W / 2 + Math.cos(a) * R; ty = H / 2 + Math.sin(a) * R; k = .08 }
        else if (swarm.mode === 'burst') { const a = p.ph * 3; tx = W / 2 + Math.cos(a) * W; ty = H / 2 + Math.sin(a) * H; k = .02 }
        else if (now - last < 2600 && mx >= 0) { const a = p.ph + t * .9; tx = mx + Math.cos(a) * p.r; ty = my + Math.sin(a) * p.r * .7; k = .03 }
        else { if (now > p.next) { p.tx = 40 + Math.random() * (W - 80); p.ty = 90 + Math.random() * (H - 180); p.next = now + 2500 + Math.random() * 4000 } tx = p.tx; ty = p.ty; k = .012 }
        p.vx = (p.vx + (tx - p.x) * k) * .86; p.vy = (p.vy + (ty - p.y) * k) * .86; p.x += p.vx; p.y += p.vy
      })
      ctx.clearRect(0, 0, W, H)
      cur.forEach(p => arrow(p.x, p.y, p.c, Math.max(-.5, Math.min(.5, p.vx * .03)) - .15))
      frames++; if (now - fpsT > 1000) { const el = document.getElementById('fps'); if (el) el.textContent = Math.min(60, frames); frames = 0; fpsT = now }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('mousemove', mm) }
  }, [reduce])
  return <canvas id="swarm" ref={ref} aria-hidden="true" />
}

export function Inspector({ on }) {
  const box = useRef(null)
  useEffect(() => {
    let el = null
    const place = () => {
      const b = box.current; if (!b) return
      if (!on || !el || !document.contains(el)) { b.style.display = 'none'; return }
      const r = el.getBoundingClientRect()
      Object.assign(b.style, { display: 'block', left: r.left - 4 + 'px', top: r.top - 4 + 'px', width: r.width + 8 + 'px', height: r.height + 8 + 'px' })
      b.querySelector('.lab').innerHTML = `${el.dataset.inspect}<em>${Math.round(r.width)} × ${Math.round(r.height)}</em>`
    }
    const over = e => { const t = e.target.closest?.('[data-inspect]'); if (t !== el) { el = t; place() } }
    const out = () => { el = null; place() }
    document.addEventListener('mouseover', over); document.addEventListener('mouseleave', out)
    addEventListener('scroll', place, { passive: true }); addEventListener('resize', place)
    const iv = setInterval(place, 400)
    place()
    return () => { document.removeEventListener('mouseover', over); document.removeEventListener('mouseleave', out); removeEventListener('scroll', place); removeEventListener('resize', place); clearInterval(iv) }
  }, [on])
  return <div className="insp" ref={box} aria-hidden="true"><i /><i /><i /><i /><div className="lab" /></div>
}

export function Dock({ inspect, setInspect, onReplay, reduce }) {
  const n = typeof window !== 'undefined' && innerWidth < 760 ? 8 : 12
  return (
    <div className="dock" role="toolbar" aria-label="Page controls">
      <div className="avs">{COLORS.slice(0, 5).map(c => <i key={c} style={{ background: c }} />)}</div>
      <span className="mono hide-sm"><b>{n}</b> cursors · <b id="fps">60</b> fps</span>
      <button className="dbtn" type="button" aria-pressed={inspect} onClick={() => setInspect(v => !v)}>Inspect</button>
      {!reduce && <button className="dbtn" type="button" onClick={onReplay}>Replay</button>}
      <a className="dbtn hire" href={UPWORK} target="_blank" rel="noopener">Hire me</a>
    </div>
  )
}
