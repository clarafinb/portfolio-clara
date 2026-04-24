import { useState } from 'react'

const steps = [
  { num:'01', title:'Requirement Gathering', desc:'Stakeholder interviews, business process analysis, and user requirement mapping.', output:'BRD · User Story · Requirement List', tools:'Interview · Workshop · Figma Whiteboard' },
  { num:'02', title:'System Architecture', desc:'Design the system architecture, tech stack decisions, and database schema.', output:'Architecture Diagram · Tech Stack · DB Schema', tools:'draw.io · Oracle · MySQL' },
  { num:'03', title:'Technical Documentation', desc:'ERD, DFD, Use Case, Sequence Diagram, Flowchart, and full System Documentation.', output:'ERD · DFD · Use Case · Sequence Diagram · System Doc', tools:'draw.io · Lucidchart · Confluence' },
  { num:'04', title:'Dev Coordination', desc:'Build the task list, assign to developers, run code reviews, and monitor team progress.', output:'Task List · Code Review · Sprint Report', tools:'Git/GitHub · Jira · Postman' },
  { num:'05', title:'Validation & QA', desc:'Feature testing, requirement validation, and deploy support on the live environment.', output:'Test Report · UAT Sign-off · Deploy Notes', tools:'Postman · SQL · Live Monitoring' },
]

export default function Process() {
  const [active, setActive] = useState(null)
  return (
    <section id="process" className="py-[120px] bg-[#091326] border-t border-wave/10 border-b">
      <div className="max-w-[1280px] mx-auto px-12">
        <div className="reveal mb-14 max-w-[720px]">
          <span className="font-mono text-xs tracking-[0.18em] uppercase text-gold inline-block mb-4">Methodology</span>
          <h2 className="font-display font-semibold text-clamp-h2 text-c-white mb-4">Five Stages from Requirement to Deployment.</h2>
          <p className="text-mist text-[17px]">How a System Analyst works — hover each stage to see the concrete deliverables and tools.</p>
        </div>
        <div className="reveal grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4 relative">
          <div className="hidden md:block absolute top-[42px] left-[8%] right-[8%] h-px z-0"
            style={{ background: 'linear-gradient(90deg,transparent,rgba(212,168,83,0.5) 10%,rgba(212,168,83,0.5) 90%,transparent)' }} />
          {steps.map((step, i) => {
            const on = active === i
            return (
              <div key={i}
                className={`relative z-[1] rounded cursor-pointer transition-all duration-300 px-[22px] py-7 ${
                  on
                    ? 'bg-gradient-to-b from-[#13365e] to-bridge border border-gold -translate-y-1'
                    : 'bg-bridge border border-wave/25'
                }`}
                onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-xl border-[1.5px] border-gold mb-[18px] transition-all duration-300 ${
                  on
                    ? 'bg-gold text-navy shadow-[0_0_0_6px_rgba(212,168,83,0.12)]'
                    : 'bg-navy text-gold'
                }`}>{step.num}</div>
                <div className="font-display font-semibold text-lg text-c-white mb-2">{step.title}</div>
                <div className="text-[13.5px] text-mist leading-[1.6] mb-4">{step.desc}</div>
                <div className={`overflow-hidden collapse-anim ${on ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-gold uppercase my-2">Output</div>
                  <div className="font-mono text-xs text-foam leading-[1.7]">{step.output}</div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-gold uppercase my-2">Tools</div>
                  <div className="font-mono text-xs text-foam leading-[1.7]">{step.tools}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
