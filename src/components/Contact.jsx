import { useState } from "react";

const contactInfo = [
  { icon: "📍", key: "Location", val: "Jakarta, Indonesia" },
  { icon: "✉", key: "Email", val: "clara.finb21@gmail.com" },
  { icon: "☎", key: "Phone", val: "+62 821 8000 9909" },
  { icon: "in", key: "LinkedIn", val: "linkedin.com/in/clara-finb" },
];

function ContactItem({ c }) {
  return (
    <div className="flex items-center gap-[14px] py-[14px] px-4 bg-wave/[.06] border border-wave/15 rounded-[3px] transition-all duration-[250ms] hover:bg-gold/5 hover:border-gold hover:translate-x-1">
      <div className="w-9 h-9 rounded-[3px] shrink-0 bg-gold/[.12] text-gold flex items-center justify-center text-[15px]">
        {c.icon}
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="font-mono text-[10px] tracking-[0.14em] text-hull uppercase">{c.key}</span>
        <span className="text-sm text-c-white font-mono">{c.val}</span>
      </div>
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <section id="contact" className="relative py-[120px] bg-gradient-to-b from-[#091326] to-navy">
      <div className="blueprint-bg" />
      <div className="max-w-[1280px] mx-auto px-12 relative z-[2]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-[72px] items-start">
          <div className="reveal">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-gold">Let's Talk</span>
            <h2 className="font-display font-semibold text-clamp-h2 text-c-white mt-4 mb-5">
              Discuss Your Project.
            </h2>
            <p className="text-mist text-base mb-8 max-w-[420px]">
              Open to opportunities as a{" "}
              <strong className="text-c-white">System Analyst</strong>, IT
              Project Manager, Business Analyst, or Solution Architect —
              especially in logistics, supply chain, and port systems.
            </p>
            <div className="flex flex-col gap-[14px] mb-8">
              {contactInfo.map((c) => (
                <ContactItem key={c.key} c={c} />
              ))}
            </div>
            <div className="flex gap-[10px] font-mono text-xs text-foam">
              <span className="py-1.5 px-3 border border-wave/25 rounded-sm">🇬🇧 English</span>
              <span className="py-1.5 px-3 border border-wave/25 rounded-sm">🇮🇩 Bahasa Indonesia</span>
            </div>
          </div>

          <form
            className="reveal bg-bridge border border-wave/25 rounded py-9 px-[34px] relative"
            onSubmit={handleSubmit}
          >
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-gold to-transparent rounded-t" />

            {[
              { label: "Full Name", type: "text", placeholder: "Jane Doe" },
              { label: "Email", type: "email", placeholder: "jane@company.com" },
            ].map((f) => (
              <div key={f.label} className="mb-5">
                <label className="block font-mono text-[11px] tracking-[0.12em] uppercase text-hull mb-2">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  required
                  placeholder={f.placeholder}
                  className="w-full bg-navy border border-wave/30 text-c-white py-3 px-[14px] font-body text-sm rounded-sm outline-none transition-[border-color] duration-200 focus:border-gold"
                />
              </div>
            ))}

            <div className="mb-5">
              <label className="block font-mono text-[11px] tracking-[0.12em] uppercase text-hull mb-2">
                Inquiry Type
              </label>
              <select
                required
                className="w-full bg-navy border border-wave/30 text-c-white py-3 px-[14px] pr-9 font-body text-sm rounded-sm outline-none appearance-none focus:border-gold transition-[border-color] duration-200"
                style={{
                  backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' stroke='%23D4A853' stroke-width='1.5' fill='none'/></svg>\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 14px center",
                }}
              >
                <option value="">— Select —</option>
                <option>Recruitment / Full-time</option>
                <option>Project / Contract</option>
                <option>Consulting</option>
                <option>Other</option>
              </select>
            </div>

            <div className="mb-5">
              <label className="block font-mono text-[11px] tracking-[0.12em] uppercase text-hull mb-2">
                Message
              </label>
              <textarea
                required
                placeholder="Tell me about your project or role..."
                className="w-full bg-navy border border-wave/30 text-c-white py-3 px-[14px] font-body text-sm rounded-sm outline-none resize-y min-h-[120px] transition-[border-color] duration-200 focus:border-gold"
              />
            </div>

            <button
              type="submit"
              className="w-full p-4 bg-gold text-navy font-mono text-[13px] tracking-[0.14em] uppercase font-medium rounded-sm transition-all duration-[250ms] mt-2 cursor-pointer hover:bg-amber hover:-translate-y-0.5"
            >
              Send Message →
            </button>

            {sent && (
              <div className="mt-[14px] font-mono text-xs text-[#7dd39b] text-center">
                ✓ Message sent. I'll reply within 24 hours.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
