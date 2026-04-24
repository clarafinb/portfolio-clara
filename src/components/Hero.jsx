import { useEffect, useRef } from 'react'

function Stars() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    size: Math.random() * 2 + 0.6,
    left: Math.random() * 100,
    top: Math.random() * 60,
    delay: Math.random() * 4,
  }))
  return (
    <>
      {stars.map((s) => (
        <span key={s.id} className="twinkle absolute bg-c-white rounded-full opacity-50" style={{
          width: s.size,
          height: s.size,
          left: `${s.left}%`,
          top: `${s.top}%`,
          animationDelay: `${s.delay}s`,
        }} />
      ))}
    </>
  )
}

function ParticleCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    let w = 0, h = 0, rafId
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -9999, y: -9999, active: false }
    let particles = []
    const count = isMobile ? 34 : 80

    function resize() {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    function init() {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2,
        r: Math.random() * 1.6 + 0.6, gold: Math.random() < 0.18,
      }))
    }
    function step() {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        if (mouse.active) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y, d2 = dx * dx + dy * dy
          if (d2 < 22000) { const d = Math.sqrt(d2) || 1; p.vx += (dx / d) * 0.02; p.vy += (dy / d) * 0.02 }
        }
        p.vx = Math.max(-1.5, Math.min(1.5, p.vx * 0.998))
        p.vy = Math.max(-1.5, Math.min(1.5, p.vy * 0.998))
        ctx.beginPath()
        ctx.fillStyle = p.gold ? 'rgba(212,168,83,0.95)' : 'rgba(168,212,239,0.75)'
        ctx.shadowBlur = p.gold ? 8 : 4
        ctx.shadowColor = p.gold ? 'rgba(212,168,83,0.6)' : 'rgba(59,158,224,0.5)'
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
      }
      ctx.shadowBlur = 0
      const md = isMobile ? 110 : 140
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j]
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy
          if (d2 < md * md) {
            const alpha = 1 - Math.sqrt(d2) / md
            ctx.strokeStyle = (a.gold || b.gold) ? `rgba(212,168,83,${alpha * 0.35})` : `rgba(46,123,181,${alpha * 0.45})`
            ctx.lineWidth = (a.gold || b.gold) ? 0.7 : 0.5
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }
      rafId = requestAnimationFrame(step)
    }
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      const cx = e.touches ? e.touches[0].clientX : e.clientX
      const cy = e.touches ? e.touches[0].clientY : e.clientY
      mouse.x = cx - rect.left; mouse.y = cy - rect.top; mouse.active = true
    }
    resize(); init(); step()
    const parent = canvas.parentElement
    window.addEventListener('resize', () => { resize(); init() })
    parent.addEventListener('mousemove', onMove)
    parent.addEventListener('mouseleave', () => { mouse.active = false })
    parent.addEventListener('touchmove', onMove, { passive: true })
    return () => { cancelAnimationFrame(rafId); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-[1] pointer-events-none" />
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden flex items-center py-[120px] pb-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="blueprint-bg" />
        <div className="absolute inset-0"><Stars /></div>
        <ParticleCanvas />

        {/* Crane left */}
        <svg viewBox="0 0 320 260" fill="none" stroke="#A8D4EF" strokeWidth="1.5"
          className="absolute bottom-[14%] left-[4%] w-[320px] h-[260px] opacity-[0.22]">
          <line x1="30" y1="250" x2="30" y2="90" /><line x1="290" y1="250" x2="290" y2="90" />
          <line x1="80" y1="250" x2="80" y2="90" /><line x1="240" y1="250" x2="240" y2="90" />
          <line x1="30" y1="90" x2="290" y2="90" />
          <line x1="30" y1="250" x2="80" y2="90" /><line x1="80" y1="250" x2="30" y2="90" />
          <line x1="240" y1="250" x2="290" y2="90" /><line x1="290" y1="250" x2="240" y2="90" />
          <rect x="140" y="72" width="40" height="22" />
          <line x1="160" y1="72" x2="160" y2="30" />
          <line x1="160" y1="30" x2="310" y2="30" /><line x1="160" y1="30" x2="10" y2="30" />
          <line x1="160" y1="30" x2="280" y2="60" /><line x1="160" y1="30" x2="40" y2="60" />
          <line x1="230" y1="30" x2="230" y2="80" /><rect x="220" y="80" width="20" height="14" />
          <line x1="0" y1="250" x2="320" y2="250" />
        </svg>

        {/* Crane right */}
        <svg className="port-crane-2 absolute bottom-[14%] right-[8%] w-[260px] h-[220px] opacity-[0.18]" viewBox="0 0 260 220" fill="none" stroke="#A8D4EF" strokeWidth="1.5">
          <line x1="20" y1="210" x2="20" y2="70" /><line x1="240" y1="210" x2="240" y2="70" />
          <line x1="70" y1="210" x2="70" y2="70" /><line x1="190" y1="210" x2="190" y2="70" />
          <line x1="20" y1="70" x2="240" y2="70" />
          <line x1="20" y1="210" x2="70" y2="70" /><line x1="70" y1="210" x2="20" y2="70" />
          <line x1="190" y1="210" x2="240" y2="70" /><line x1="240" y1="210" x2="190" y2="70" />
          <rect x="115" y="55" width="30" height="18" />
          <line x1="130" y1="55" x2="130" y2="20" />
          <line x1="130" y1="20" x2="250" y2="20" /><line x1="130" y1="20" x2="10" y2="20" />
          <line x1="200" y1="20" x2="200" y2="65" /><rect x="192" y="65" width="16" height="10" />
          <line x1="0" y1="210" x2="260" y2="210" />
        </svg>

        {/* Ship */}
        <svg className="ship-anim absolute bottom-[16%] -left-[20vw] w-[180px] opacity-[0.32]" viewBox="0 0 220 80" fill="none" stroke="#C8DCF0" strokeWidth="1.5">
          <path d="M10,55 L200,55 L190,72 L20,72 Z" fill="rgba(168,212,239,0.15)" />
          <rect x="150" y="30" width="40" height="25" />
          <rect x="158" y="36" width="6" height="8" fill="#D4A853" stroke="none" />
          <rect x="170" y="36" width="6" height="8" fill="#D4A853" stroke="none" />
          <rect x="30" y="42" width="20" height="13" /><rect x="52" y="42" width="20" height="13" />
          <rect x="74" y="42" width="20" height="13" /><rect x="96" y="42" width="20" height="13" />
          <rect x="118" y="42" width="20" height="13" />
          <rect x="30" y="28" width="20" height="13" /><rect x="52" y="28" width="20" height="13" />
          <rect x="74" y="28" width="20" height="13" /><rect x="96" y="28" width="20" height="13" />
          <rect x="165" y="18" width="10" height="12" />
        </svg>

        {/* Waves */}
        <div className="absolute bottom-0 inset-x-0 h-[180px] z-[1]">
          <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="w-full h-full block">
            <path className="wave-anim-1" d="M0,90 Q360,60 720,90 T1440,90 L1440,180 L0,180 Z" fill="rgba(46,123,181,0.22)" />
            <path className="wave-anim-2" d="M0,110 Q360,140 720,110 T1440,110 L1440,180 L0,180 Z" fill="rgba(26,74,122,0.4)" />
            <path d="M0,140 Q360,155 720,140 T1440,140 L1440,180 L0,180 Z" fill="rgba(10,22,40,0.85)" />
          </svg>
        </div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 z-[2]" style={{ background: 'radial-gradient(ellipse at 30% 40%, rgba(46,123,181,0.12) 0%, transparent 55%), linear-gradient(180deg, rgba(10,22,40,0.5) 0%, rgba(10,22,40,0.2) 40%, rgba(10,22,40,0.85) 100%)' }} />

      {/* Content */}
      <div className="max-w-[1280px] mx-auto px-12 relative z-[3] w-full">
        <div className="max-w-[900px]">
          <div className="fade-up-1 inline-flex items-center gap-[14px] mb-8">
            <span className="w-10 h-px bg-gold inline-block" />
            <span className="font-mono text-md font-medium tracking-[0.18em] uppercase text-gold">
              System Analyst . Project Lead
            </span>
          </div>

          <h1 className="fade-up-2 font-display font-bold text-6xl text-clamp-h1 text-c-white mb-6">
            Clara Fin <span className="text-gold italic font-semibold">Badillah</span>
          </h1>

          <div className="fade-up-3 font-display text-xl text-clamp-sub text-foam font-semibold mb-7 max-w-[720px]">
            Designing Systems. <span className="text-gold px-1.5">·</span> Leading Execution.<br />
          </div>

          <p className="fade-up-4 text-[20px] text-mist max-w-[620px] mb-11 leading-relaxed">
            <strong className="text-c-white">7+ years</strong> of expertise in Software Development — a solid 5-year foundation in <strong className="text-c-white">Fullstack Engineering</strong> evolved into <strong className="text-c-white">System Analysis</strong> for the last 2 years.
          </p>

          <div className="fade-up-5 flex gap-4 flex-wrap">
            <a href="#projects"
              className="inline-flex items-center gap-[10px] py-4 px-7 border border-wave rounded-sm font-mono text-[13px] tracking-[0.08em] uppercase text-c-white bg-wave/10 transition-all duration-[250ms] hover:bg-wave hover:-translate-y-0.5"
            >View My Projects <span>→</span></a>
            {/* <a href="#"
              className="inline-flex items-center gap-[10px] py-4 px-7 border border-gold rounded-sm font-mono text-[13px] tracking-[0.08em] uppercase text-gold transition-all duration-[250ms] hover:bg-gold hover:text-navy hover:-translate-y-0.5"
            >Download CV <span>↓</span></a> */}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2 text-hull font-mono text-[10px] tracking-[0.2em]">
        <svg className="buoy-anim" width="32" height="40" viewBox="0 0 32 40" fill="none">
          <circle cx="16" cy="24" r="10" fill="#D4A853" stroke="#0A1628" strokeWidth="1.5" />
          <rect x="4" y="22" width="24" height="4" fill="#0A1628" />
          <path d="M14 14 L16 6 L18 14 Z" fill="#D4A853" />
          <line x1="16" y1="14" x2="16" y2="6" stroke="#0A1628" strokeWidth="1.5" />
        </svg>
        <span>scroll</span>
      </div>
    </section>
  )
}
