import { useState } from 'react'

const projects = [
  { icon:'🔄', cat:'crm', catLabel:'CRM & Customer', title:'P-Connect CRM Re-engineering', desc:"Led an end-to-end analysis of Pelindo's legacy CRM architecture, identified bottlenecks, and redesigned the database schema for scalability. Built the task list and led code reviews throughout the re-engineering process.", saOutput:['ERD','System Architecture','Sequence Diagram','Task List','Code Review'], stack:['Oracle','ASP .Net Core','React JS','draw.io'], role:'System Analyst & Tech Lead' },
  { icon:'📚', cat:'ops', catLabel:'Operations & Port', title:'Portaverse LMS — External Course Integration', desc:'Analyzed integration requirements for external courses into the Pelindo Group LMS, designed a scalable integration workflow, updated the system architecture, and coordinated team implementation.', saOutput:['ERD','Integration Architecture','Sequence Diagram','Business Process Map'], stack:['MySQL','Node.js','Express.js','React JS','draw.io'], role:'System Analyst & Integration Lead' },
  { icon:'💰', cat:'fin', catLabel:'Finance & Compliance', title:'Income — Shareholder Loan Monitoring', desc:'Analyzed financial business rules between Pelindo subsidiaries. Designed complete system documentation and a database schema for loan tracking, approval workflow, and financial reconciliation.', saOutput:['DFD','ERD','Flowchart','Use Case','System Architecture','DB Schema'], stack:['Oracle','ASP .Net Core','React JS','draw.io'], role:'System Analyst & Tech Spec Lead' },
  { icon:'⚓', cat:'ops', catLabel:'Operations & Port', title:'Cruise Pelindo — Port Information App', desc:'Led user requirement and operational process analysis for Benoa Port. Designed technical documentation and a real-time database structure for vessel schedules and port facilities.', saOutput:['DFD','ERD','System Architecture','Flowchart','Use Case'], stack:['Oracle','ASP .Net Core','React JS','draw.io'], role:'System Analyst & Requirement Lead' },
  { icon:'📋', cat:'fin', catLabel:'Finance & Compliance', title:'E-Service Reimbursement — PPh 23 Tax Module', desc:"Analyzed the business process and PPh 23 regulations to design a reimbursement module within Pelindo's E-Service platform — complete with approval workflow and digital document management.", saOutput:['DFD','ERD','Flowchart','Use Case','Integration Design','Task Management'], stack:['PHP','Oracle','draw.io'], role:'System Analyst & Module Design Lead' },
  { icon:'🔗', cat:'int', catLabel:'Integration', title:'E-Service TSJ — Container Transaction Integration', desc:"Designed conditional transaction logic for TSJ container operations at the container terminal, and a real-time two-way data integration flow between Pelindo E-Service and TSJ's internal systems.", saOutput:['DFD','ERD','Integration Architecture','Stored Procedures','Flowchart'], stack:['PHP','Oracle','draw.io'], role:'System Analyst & Integration Architect' },
]
const filters = [{ key:'all', label:'All' },{ key:'crm', label:'CRM & Customer' },{ key:'ops', label:'Operations & Port' },{ key:'fin', label:'Finance & Compliance' },{ key:'int', label:'Integration' }]

function Card({ p }) {
  return (
    <article className="group bg-bridge border border-wave/[.22] rounded flex flex-col transition-all duration-300 ease-expo relative overflow-hidden px-[26px] py-7 hover:border-wave hover:-translate-y-[6px] hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)]">
      <div className="absolute top-0 left-0 w-0 h-0.5 bg-gold transition-[width] duration-[400ms] ease-in-out group-hover:w-full" />
      <div className="flex items-center justify-between mb-[22px]">
        <div className="w-11 h-11 rounded bg-wave/[.14] border border-wave/25 flex items-center justify-center text-[22px]">{p.icon}</div>
        <span className="font-mono text-[10px] tracking-[0.14em] py-[5px] px-[10px] bg-signal/10 border border-signal/30 text-signal rounded-sm uppercase">{p.catLabel}</span>
      </div>
      <h3 className="font-display font-semibold text-xl text-c-white mb-3 leading-[1.3]">{p.title}</h3>
      <div className="h-px bg-wave/20 mb-[14px]" />
      <p className="text-mist text-sm leading-[1.65] mb-5 grow">{p.desc}</p>
      <div className="mb-4">
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase mb-2 flex items-center gap-2 text-gold">SA Output <span className="flex-1 h-px bg-gold opacity-20" /></div>
        <div className="flex flex-wrap gap-1.5">
          {p.saOutput.map((t) => <span key={t} className="font-mono text-[11px] py-1 px-[9px] rounded-sm bg-gold/10 text-gold border border-gold/25">{t}</span>)}
        </div>
      </div>
      <div className="mb-0">
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase mb-2 flex items-center gap-2 text-signal">Stack <span className="flex-1 h-px bg-signal opacity-20" /></div>
        <div className="flex flex-wrap gap-1.5">
          {p.stack.map((t) => <span key={t} className="font-mono text-[11px] py-1 px-[9px] rounded-sm bg-wave/10 text-foam border border-wave/20">{t}</span>)}
        </div>
      </div>
      <div className="flex justify-between items-center mt-5 pt-[18px] border-t border-wave/15">
        <span className="font-mono text-[10.5px] tracking-[0.1em] text-hull uppercase">{p.role}</span>
        <span className="font-mono text-[11px] text-gold flex items-center gap-1.5 transition-transform duration-200 group-hover:translate-x-1">Detail →</span>
      </div>
    </article>
  )
}

export default function Projects() {
  const [active, setActive] = useState('all')
  const visible = projects.filter((p) => active === 'all' || p.cat === active)
  return (
    <section id="projects" className="py-[120px] bg-[#091326]">
      <div className="max-w-[1280px] mx-auto px-12">
        <div className="reveal mb-14 max-w-[720px]">
          <span className="font-mono text-xs tracking-[0.18em] uppercase text-gold inline-block mb-4">Project Portfolio</span>
          <h2 className="font-display font-semibold text-clamp-h2 text-c-white mb-4">Enterprise Systems for Pelindo Group.</h2>
          <p className="text-mist text-[17px]">Six projects I led as System Analyst — each card emphasizes analysis deliverables, not just a tech stack.</p>
        </div>
        <div className="reveal flex flex-wrap gap-2 mb-10 pb-4 border-b border-wave/15">
          {filters.map((f) => (
            <button key={f.key} onClick={() => setActive(f.key)}
              className={`font-mono text-xs tracking-[0.08em] py-[10px] px-[18px] rounded-sm uppercase transition-all duration-[250ms] ${
                active === f.key
                  ? 'border border-gold bg-gold text-navy'
                  : 'border border-wave/30 bg-transparent text-mist'
              }`}
            >{f.label}</button>
          ))}
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-6">
          {visible.map((p) => <Card key={p.title} p={p} />)}
        </div>
      </div>
    </section>
  )
}
