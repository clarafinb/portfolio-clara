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

export default function About() {
  const r7 = useCounter(7, "+");
  const r6 = useCounter(6);
  const r4 = useCounter(4);

  return (
    <section
      id="about"
      className="relative py-[120px] bg-gradient-to-b from-navy to-[#091326]"
    >
      <div className="blueprint-bg" />
      <div className="max-w-[1280px] mx-auto px-12 relative z-[2]">
        <div className="reveal mb-14 max-w-[720px]">
          <span className="font-mono text-xs tracking-[0.18em] uppercase text-gold inline-block mb-4">
            About Me
          </span>
          <h2 className="font-display font-semibold text-clamp-h2 text-c-white">
            A System Analyst Who Leads,
            <br />
            Not Just Executes.
          </h2>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-[72px] items-start">
          <div className="reveal flex flex-col gap-5">
            {[
              <>
                I'm a{" "}
                <strong className="text-c-white">System Analyst</strong>{" "}
                based in Jakarta, specializing in maritime logistics and port
                systems. Over{" "}
                <strong className="text-c-white">7 years</strong> at PT.
                Integrasi Logistik Cipta Solusi, I've been directly embedded in
                the digital ecosystem of{" "}
                <strong className="text-c-white">Pelindo Group</strong> —
                from the Pontianak Container Terminal to Benoa Port.
              </>,
              <>
                My role covers the entire system analysis lifecycle: eliciting
                business requirements from stakeholders, designing architecture
                and database schemas, producing{" "}
                <strong className="text-c-white">
                  complete technical documentation
                </strong>{" "}
                (ERD, DFD, Use Case, Sequence Diagram), leading developer teams,
                and validating implementations in live environments.
              </>,
              <>
                I believe great systems come from a deep understanding of
                business processes — not just code that runs.
              </>,
            ].map((text, i) => (
              <p key={i} className="text-mist text-[16.5px]">
                {text}
              </p>
            ))}
          </div>

          <div className="reveal overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-0.5 z-[2]" />
            <img
              src="/me1.jpeg"
              alt="Clara Fin Badillah"
              className="w-1/2 h-full object-cover object-top block"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(9,19,38,0.85)]" />
            <span className="absolute bottom-3 left-[14px] font-mono text-[10px] tracking-[0.18em] text-[#E8F4FF] uppercase z-[1]">
              // Clara Fin Badillah
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
