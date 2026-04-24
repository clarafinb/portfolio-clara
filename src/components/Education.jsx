const tags = ['System Analyst','Business Analyst','Information System','Decision Support System','Feasibility Study','Computer Programming']

export default function Education() {
  return (
    <section id="education" className="py-[120px] bg-navy">
      <div className="max-w-[1280px] mx-auto px-12">
        <div className="reveal mb-14 max-w-[720px]">
          <span className="font-mono text-md tracking-[0.18em] uppercase text-gold inline-block mb-4">Education</span>
          <h2 className="font-display font-semibold text-clamp-h2 text-c-white">Academic Foundation.</h2>
        </div>
        <div className="reveal bg-bridge border border-wave/25 rounded py-10 px-11 grid grid-cols-[auto_1fr] gap-8 items-center max-w-[920px] mx-auto">
          {/* <div className="w-[92px] h-[92px] rounded-full bg-[radial-gradient(circle,#111F38_0%,#0D2B4E_100%)] border-[1.5px] border-gold flex items-center justify-center font-display font-bold text-[22px] text-gold relative shrink-0">
            <div className="absolute inset-1.5 rounded-full border border-dashed border-gold/40" />
            UNSRI
          </div> */}
          <div>
            <div className="font-display font-semibold text-[22px] text-c-white mb-1.5">Sriwijaya University — Palembang, Indonesia</div>
            <div className="font-mono text-xs tracking-[0.1em] text-gold uppercase mb-[14px]">
              B.Sc. Informatics Engineering <span className="text-hull mx-2">·</span> 2013–2017 <span className="text-hull mx-2">·</span> GPA 3.37/4.00
            </div>
            <div className="text-sm text-mist mb-[14px]">Academic foundation relevant to the System Analyst role:</div>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((t) => <span key={t} className="font-mono text-[11px] py-1 px-[10px] bg-wave/10 text-foam border border-wave/25 rounded-sm">{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
