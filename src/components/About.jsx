import { useEffect, useRef } from "react";

function useCounter(target, suffix = "") {
  const ref = useRef(null);
  const ran = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !ran.current) {
          ran.current = true;
          let start = 0;
          const step = target / (1500 / 16);
          const timer = setInterval(() => {
            start = Math.min(start + step, target);
            el.textContent = Math.floor(start) + suffix;
            if (start >= target) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix]);
  return ref;
}

const timeline = [
  { icon: '⚓', company: 'PT. Integrasi Logistik Cipta Solusi', active: true, role: 'System Analyst', period: 'March 2024 – Present', desc: 'Leading analysis and system design for enterprise platforms across Pelindo Group. Accountable for technical direction, system documentation, developer task assignment, and validating implementations in the live environment.', detail: { label: 'PROJECTS', text: 'P-Connect CRM · Portaverse LMS · Income Monitoring · Cruise Pelindo · E-Service Reimbursement · TSJ Integration' } },
  { icon: '⚓', company: 'PT. Integrasi Logistik Cipta Solusi', active: false, role: 'Web Developer', period: 'July 2019 – February 2024', desc: 'Full-stack development and deployment of web systems for a range of Pelindo applications: E-Record Center, TOS Nusantara across multiple ports (Pontianak, Ambon, Makassar, Belawan, Tanjung Priok), mooring systems, and API integration across the Pelindo ecosystem.', detail: { label: 'DOMAIN', text: 'Port Operations · Terminal Management · Logistics Integration' } },
  { icon: '◎', company: 'PT. Huawei — Jakarta', active: false, role: 'OSS IT Engineer', period: 'March 2018 – June 2019', desc: 'Development and maintenance of the Network Monitoring System for the Indosat project. Built the PLN OFF Report module.', detail: null },
  { icon: '◈', company: 'PT. Telkomsel — Palembang', active: false, role: 'Internship Web Developer', period: 'December 2015', desc: 'Web Network Monitoring system for Grapari and Mitra Telkomsel.', detail: null },
];

export default function About() {
  const r7 = useCounter(7, "+");
  const r10 = useCounter(10, "+"); // Projects
  const r100 = useCounter(100, "%"); // Reliability

  return (
    <section id="about" className="relative bg-navy overflow-hidden">
      {/* Blueprint background for the whole section */}
      <div className="blueprint-bg opacity-30" />

      {/* --- Section 1: Hero / Intro --- */}
      <div className="min-h-[80vh] flex items-center relative z-[2] py-20">
        <div className="max-w-[1280px] mx-auto px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <span className="font-mono text-md tracking-[0.18em] uppercase text-gold inline-block mb-4">
              The Profile
            </span>
            {/* <h2 className="font-display font-bold text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] text-c-white mb-8">
              Navigating <br />
              <span className="text-gold">Complex Systems</span> <br />
              with Precision.
            </h2> */}
            <p className="text-mist text-lg max-w-[540px] mb-10 leading-relaxed">
              I'm Clara Fin Badillah, a System Analyst based in Jakarta. I bridge the gap between complex business requirements and technical implementation, specializing in maritime logistics and port digital ecosystems.
            </p>
            <div className="flex gap-12 border-t border-wave/20 pt-10">
              <div>
                <div ref={r7} className="text-4xl font-display font-bold text-c-white mb-1">0</div>
                <div className="text-xs font-mono uppercase tracking-widest text-hull">Years Exp.</div>
              </div>
              <div>
                <div ref={r10} className="text-4xl font-display font-bold text-c-white mb-1">0</div>
                <div className="text-xs font-mono uppercase tracking-widest text-hull">Key Projects</div>
              </div>
              {/* <div>
                <div ref={r100} className="text-4xl font-display font-bold text-c-white mb-1">0</div>
                <div className="text-xs font-mono uppercase tracking-widest text-hull">Precision</div>
              </div> */}
            </div>
          </div>
          <div className="reveal relative">
            <div className="relative">
              <img
                src="/me1.jpeg"
                alt="Clara Fin Badillah"
                className="w-1/2 h-full object-cover object-top block"
              // className="w-full aspect-[4/5] object-cover hover:grayscale-0 transition-all duration-700"
              />
              {/* <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" /> */}
            </div>
            {/* Decorative Elements */}
            {/* <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-gold/30 z-0" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-gold/30 z-0" /> */}
          </div>
        </div>
      </div>

      {/* --- Section 2: The Story --- */}
      {/* <div className="py-24 bg-[#091326]/50 relative z-[2] border-y border-wave/10">
        <div className="max-w-[1280px] mx-auto px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 reveal">
              <h3 className="font-display font-semibold text-3xl text-c-white sticky top-32">
                My Story & <br /> <span className="text-gold">Philosophy</span>
              </h3>
            </div>
            <div className="lg:col-span-8 reveal space-y-8 text-mist text-[17px] leading-relaxed">
              <p>
                My journey began with <strong className="text-c-white">5 years</strong> in the trenches of <strong className="text-c-white">Fullstack Development</strong>, where I learned that
                <strong className="text-c-white"> code is only as good as the logic behind it</strong>.
                Now, with 7+ years total experience at PT. Integrasi Logistik Cipta Solusi, I've spent the last <strong className="text-c-white">2 years</strong> transitioning into a
                <strong className="text-c-white">System Analyst</strong> role, architecting the very systems I once used to build.
              </p>
              <p>
                Being embedded in the <strong className="text-c-white">Pelindo Group</strong> ecosystem taught me the scale of maritime logistics.
                From the Pontianak Container Terminal to the Benoa Port, I've seen how digital systems aren't just software—they are the pulse of global trade.
              </p>
              <div className="py-6 border-l-2 border-gold pl-8 my-10 italic bg-gold/5">
                "I believe great systems come from a deep understanding of business processes — not just code that runs. My role is to be the translator between the boardroom and the server room."
              </div>
              <p>
                As a System Analyst, I specialize in eliciting business requirements from stakeholders, designing robust database schemas, and producing
                <strong className="text-c-white"> complete technical documentation</strong> (ERD, DFD, Use Case).
                I lead developer teams not just by assigning tasks, but by ensuring every developer understands the *why* behind the architecture.
              </p>
            </div>
          </div>
        </div>
      </div> */}

      {/* --- Section 3: Career Journey (Integrated Experience) --- */}
      <div id="experience" className="py-32 relative z-[2]">
        <div className="max-w-[1280px] mx-auto px-12">
          <div className="reveal mb-16 text-center">
            {/* <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold mb-4 inline-block">// Professional Progression</span> */}
            <h2 className="font-display font-bold text-4xl text-c-white">The Career Path</h2>
          </div>

          <div className="relative max-w-[920px] mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-wave/30 to-transparent lg:-translate-x-1/2" />

            {timeline.map((item, i) => (
              <div key={i} className={`reveal relative mb-20 lg:mb-32 flex flex-col lg:flex-row items-center ${i % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Node */}
                <div className={`absolute left-0 lg:left-1/2 top-0 w-12 h-12 rounded-full border border-gold flex items-center justify-center z-10 lg:-translate-x-1/2 transition-all duration-500 ${item.active ? 'bg-gold text-navy active-node' : 'bg-navy text-gold'}`}>
                  <span className="text-xl">{item.icon}</span>
                </div>

                {/* Content */}
                <div className={`w-full lg:w-[45%] pl-20 lg:pl-0 ${i % 2 === 0 ? 'lg:pr-16 text-left lg:text-right' : 'lg:pl-16 text-left'}`}>
                  <div className="mb-2">
                    <span className="font-mono text-[10px] tracking-widest text-gold uppercase">{item.period}</span>
                  </div>
                  <h4 className="font-display font-bold text-2xl text-c-white mb-1">{item.company}</h4>
                  <div className="font-mono text-sm text-signal mb-4 uppercase tracking-wider">{item.role}</div>
                  <p className="text-mist text-base mb-6 leading-relaxed">
                    {item.desc}
                  </p>
                  {item.detail && (
                    <div className={`p-4 bg-bridge/40 border-l-2 border-gold rounded-sm inline-block ${i % 2 === 0 ? 'lg:border-l-0 lg:border-r-2' : ''}`}>
                      <span className="font-mono text-[10px] text-hull block mb-1 uppercase tracking-tighter">{item.detail.label}</span>
                      <span className="text-xs text-foam leading-tight">{item.detail.text}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom transition gradient */}
      <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-navy to-transparent pointer-events-none z-[1]" />
    </section>
  );
}
