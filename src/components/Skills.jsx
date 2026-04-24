import { useEffect, useRef } from 'react'

const saBadges = ['ERD & Database Design','System Architecture Design','DFD (Data Flow Diagram)','Use Case Diagram','Sequence Diagram','Flowchart','Technical Documentation','Code & Logic Review','Task List & Developer Lead','Requirement Analysis','Business Process Mapping','Integration Design','Feature Validation','Stakeholder Coordination']
const techCols = [
  { title: 'Frontend', n: '01', items: ['React JS','Next JS','ASP .Net MVC','HTML / CSS','Bootstrap','Ext JS · jQuery'] },
  { title: 'Backend', n: '02', items: ['Node.js','Express.js','ASP .Net Core','PHP Laravel','PHP CI','REST API'] },
  { title: 'Database', n: '03', items: ['Oracle','MySQL','Schema Design','Stored Procedures'] },
  { title: 'Tools', n: '04', items: ['draw.io','Git / GitHub','Postman','Docker','XAMPP'] },
]

export default function Skills() {
  const badgeRefs = useRef([])
  const sectionRef = useRef(null)
  const triggered = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !triggered.current) {
        triggered.current = true
        badgeRefs.current.forEach((el, i) => { if (el) setTimeout(() => el.classList.add('in'), i * 55) })
      }
    }, { threshold: 0.1 })
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="py-[120px] bg-navy">
      <div className="max-w-[1280px] mx-auto px-12">
        <div className="reveal mb-10 max-w-[720px]">
          <span className="font-mono text-md tracking-[0.18em] uppercase text-gold inline-block mb-4">Expertise</span>
          <h2 className="font-display font-semibold text-clamp-h2 text-c-white mb-4">From Analysis to Execution.</h2>
          {/* <p className="text-mist text-[17px]">My core expertise is system analysis and project leadership. The technical stack is a supporting cast — not the headline.</p> */}
        </div>

        <div ref={sectionRef} className="reveal relative rounded mb-8 px-12 pt-12 pb-11 shadow-[0_20px_60px_-30px_rgba(212,168,83,0.35)] border-[1.5px] border-gold bg-gradient-to-b from-[#102e52] to-[#0b2240]">
          {[{top:-8,left:-8,borderRight:'none',borderBottom:'none'},{top:-8,right:-8,borderLeft:'none',borderBottom:'none'},{bottom:-8,left:-8,borderRight:'none',borderTop:'none'},{bottom:-8,right:-8,borderLeft:'none',borderTop:'none'}].map((s,i) => (
            <span key={i} className="absolute w-4 h-4 border-[1.5px] border-gold" style={s} />
          ))}
          <div className="flex items-baseline justify-between gap-6 mb-2 flex-wrap">
            <div className="font-display font-bold text-[26px] text-c-white">
              System Analysis <span className="text-gold">&</span> Project Management
            </div>
            {/* <span className="font-mono text-xs tracking-[0.18em] uppercase text-gold">// Core Competency</span> */}
          </div>
          <p className="text-mist text-[15px] max-w-[640px] mb-7">Core competencies as a System Analyst and Project Lead — mapping requirements, designing systems, leading teams, and validating results.</p>
          <div className="flex flex-wrap gap-[10px]">
            {saBadges.map((badge, i) => (
              <span key={badge} ref={(el) => (badgeRefs.current[i] = el)} className="sa-badge-item sa-badge font-mono text-[13px] py-[10px] px-4 bg-gold/[.08] border border-gold/[.35] text-gold rounded-sm tracking-[0.04em] cursor-default inline-flex items-center gap-[10px] transition-all duration-[250ms] hover:bg-gold/[.18] hover:-translate-y-0.5">
                <span className="w-1.5 h-1.5 bg-gold rounded-full opacity-70 shrink-0" />{badge}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
          {techCols.map((col) => (
            <div key={col.title} className="reveal bg-bridge border border-wave/20 rounded p-[22px_22px_22px_22px] py-6 px-[22px] transition-[border-color,transform] duration-[250ms] hover:border-wave hover:-translate-y-[3px]">
              <h4 className="font-mono text-[11px] tracking-[0.18em] text-signal uppercase pb-[14px] mb-4 border-b border-wave/25 flex justify-between">
                {col.title} <span className="text-hull text-[10px]">/ {col.n}</span>
              </h4>
              <div className="flex flex-col gap-[10px]">
                {col.items.map((item) => (
                  <span key={item} className="font-mono text-[13px] text-foam flex items-center gap-[10px]">
                    <span className="w-1 h-1 bg-wave rounded-sm shrink-0" />{item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
