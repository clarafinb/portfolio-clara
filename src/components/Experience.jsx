const timeline = [
  { icon:'⚓', company:'PT. Integrasi Logistik Cipta Solusi', active:true, role:'System Analyst', period:'March 2024 – Present', desc:'Leading analysis and system design for enterprise platforms across Pelindo Group. Accountable for technical direction, system documentation, developer task assignment, and validating implementations in the live environment.', detail:{ label:'PROJECTS', text:'P-Connect CRM · Portaverse LMS · Income Monitoring · Cruise Pelindo · E-Service Reimbursement · TSJ Integration' } },
  { icon:'⚓', company:'PT. Integrasi Logistik Cipta Solusi', active:false, role:'Web Developer', period:'July 2019 – February 2024 · 4 yrs 8 mos', desc:'Full-stack development and deployment of web systems for a range of Pelindo applications: E-Record Center, TOS Nusantara across multiple ports (Pontianak, Ambon, Makassar, Belawan, Tanjung Priok), mooring systems, and API integration across the Pelindo ecosystem.', detail:{ label:'DOMAIN', text:'Port Operations · Terminal Management · Logistics Integration' } },
  { icon:'◎', company:'PT. Huawei — Jakarta', active:false, role:'OSS IT Engineer', period:'March 2018 – June 2019', desc:'Development and maintenance of the Network Monitoring System for the Indosat project. Built the PLN OFF Report module.', detail:null },
  { icon:'◈', company:'PT. Telkomsel — Palembang', active:false, role:'Internship Web Developer', period:'December 2015', desc:'Web Network Monitoring system for Grapari and Mitra Telkomsel.', detail:null },
]

export default function Experience() {
  return (
    <section id="experience" className="py-[120px] bg-navy">
      <div className="max-w-[1280px] mx-auto px-12">
        <div className="reveal mb-3 max-w-[720px]">
          <span className="font-mono text-md tracking-[0.18em] uppercase text-gold inline-block mb-4">Career Journey</span>
          {/* <h2 className="font-display font-semibold text-clamp-h2 text-c-white mb-4">Seven Years in the Pelindo Ecosystem.</h2>
          <p className="text-mist text-[17px]">From Web Developer to System Analyst — a track record of growth in a single industry I understand deeply.</p> */}
        </div>
        <div className="relative max-w-[920px] mx-auto">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-gold to-gold/20" />
          {timeline.map((item, i) => (
            <div key={i} className={`reveal relative pl-20 ${i < timeline.length - 1 ? 'pb-12' : ''}`}>
              <div className={`${item.active ? 'active-node' : ''} absolute left-0 top-1 w-[50px] h-[50px] border-[1.5px] border-gold rounded-full flex items-center justify-center text-lg ${
                item.active
                  ? 'bg-gold text-navy'
                  : 'bg-navy text-gold shadow-[0_0_0_6px_#0A1628,0_0_24px_rgba(212,168,83,0.25)]'
              }`}>
                {item.icon}
              </div>
              <div className="flex items-baseline gap-[14px] mb-1 flex-wrap">
                <div className="font-display font-semibold text-xl text-c-white">{item.company}</div>
                {item.active && (
                  <span className="font-mono text-[10px] tracking-[0.16em] bg-[rgba(90,180,120,0.14)] text-[#7dd39b] border border-[rgba(125,211,155,0.3)] py-[3px] px-[10px] rounded-sm uppercase">● Active</span>
                )}
              </div>
              <div className="font-mono text-xs tracking-[0.14em] text-gold uppercase mb-[14px]">
                {item.role} <span className="text-hull mx-[10px]">·</span> {item.period}
              </div>
              <p className="text-mist text-[15px] mb-[14px] max-w-[680px]">{item.desc}</p>
              {item.detail && (
                <div className="font-mono text-xs text-foam py-3 px-4 bg-wave/[.06] border-l-2 border-l-wave rounded-sm">
                  <span className="text-signal mr-2">{item.detail.label}</span>{item.detail.text}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
