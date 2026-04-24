function SocialLink({ href, label, icon }) {
  return (
    <a href={href} aria-label={label}
      className="w-10 h-10 rounded-[3px] border border-wave/30 flex items-center justify-center text-mist transition-all duration-[250ms] hover:border-gold hover:text-gold hover:-translate-y-[3px]">
      {icon}
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="relative bg-[#070f1e] pt-20 pb-8 overflow-hidden border-t border-wave/[0.12]">
      {/* Port silhouette */}
      <div className="absolute bottom-10 inset-x-0 opacity-[0.12] pointer-events-none">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none" stroke="#A8D4EF" strokeWidth="1" className="w-full h-[120px] block">
          <line x1="0" y1="100" x2="1440" y2="100"/>
          <g transform="translate(120,0)"><line x1="0" y1="100" x2="0" y2="30"/><line x1="60" y1="100" x2="60" y2="30"/><line x1="0" y1="30" x2="60" y2="30"/><line x1="0" y1="100" x2="60" y2="30"/><line x1="30" y1="30" x2="30" y2="10"/><line x1="30" y1="10" x2="140" y2="10"/><line x1="30" y1="10" x2="-50" y2="10"/></g>
          <g transform="translate(380,20)"><line x1="0" y1="80" x2="0" y2="20"/><line x1="50" y1="80" x2="50" y2="20"/><line x1="0" y1="20" x2="50" y2="20"/><line x1="25" y1="20" x2="25" y2="5"/><line x1="25" y1="5" x2="120" y2="5"/><line x1="25" y1="5" x2="-40" y2="5"/></g>
          <g transform="translate(620,50)"><path d="M0,40 L300,40 L290,55 L10,55 Z"/><rect x="220" y="22" width="50" height="18"/><rect x="20" y="30" width="180" height="10"/><rect x="20" y="20" width="180" height="10"/><line x1="245" y1="22" x2="245" y2="10"/></g>
          <g transform="translate(1050,10)"><line x1="0" y1="90" x2="0" y2="25"/><line x1="55" y1="90" x2="55" y2="25"/><line x1="0" y1="25" x2="55" y2="25"/><line x1="55" y1="90" x2="0" y2="25"/><line x1="28" y1="25" x2="28" y2="8"/><line x1="28" y1="8" x2="130" y2="8"/><line x1="28" y1="8" x2="-45" y2="8"/></g>
          <g transform="translate(1280,20)"><path d="M0,80 L6,20 L20,20 L26,80 Z"/><rect x="4" y="10" width="18" height="10"/><path d="M4,10 L13,2 L22,10 Z"/></g>
        </svg>
      </div>
      {/* Waves */}
      <div className="absolute bottom-0 inset-x-0 h-20 z-0 opacity-[0.35]">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-full block">
          <path className="wave-anim-1" d="M0,40 Q360,10 720,40 T1440,40 L1440,80 L0,80 Z" fill="rgba(46,123,181,0.3)"/>
          <path className="wave-anim-2" d="M0,55 Q360,80 720,55 T1440,55 L1440,80 L0,80 Z" fill="rgba(26,74,122,0.4)"/>
        </svg>
      </div>

      <div className="max-w-[1280px] mx-auto px-12 relative z-[2] text-center">
        <div className="font-display font-bold text-[28px] text-c-white mb-1.5">Clara Fin Badillah</div>
        <div className="font-mono text-xs tracking-[0.14em] text-gold uppercase mb-1.5">System Analyst · Project Lead</div>
        <div className="font-mono text-xs text-hull mb-7">Jakarta, Indonesia</div>
        <div className="flex gap-3 justify-center mb-8">
          <SocialLink href="#" label="LinkedIn" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/></svg>} />
          <SocialLink href="mailto:clara.finb21@gmail.com" label="Email" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 7 9-7"/></svg>} />
          <SocialLink href="#" label="GitHub" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>} />
        </div>
        <div className="font-mono text-[11px] tracking-[0.1em] text-hull pt-6 border-t border-wave/10">
          © 2026 Clara Fin Badillah · Designed for Command Bridge
        </div>
      </div>
    </footer>
  )
}
