import { useState, useEffect } from 'react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#process', label: 'Process' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 inset-x-0 z-[100] transition-[background,backdrop-filter,border-color] duration-300 border-b ${
      scrolled
        ? 'bg-navy/85 backdrop-blur-[14px] border-wave/15'
        : 'bg-transparent border-transparent'
    }`}>
      <div className="max-w-[1280px] mx-auto px-12">
        <div className="flex items-center justify-between h-[72px]">
          <a href="#home" className="font-display font-bold text-xl tracking-[0.12em] flex items-center gap-[10px] text-c-white">
            <span className="w-2 h-2 bg-gold rounded-full shadow-[0_0_12px_#D4A853] inline-block" />
            CFB
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href}
                className="text-sm text-mist relative py-1 transition-colors duration-200 hover:text-c-white"
              >{l.label}</a>
            ))}
            {/* <a href="#contact"
              className="border border-gold text-gold py-[10px] px-5 rounded-sm text-[13px] font-mono tracking-[0.08em] transition-all duration-[250ms] hover:bg-gold hover:text-navy"
            >Hire Me →</a> */}
          </div>

          <button className="flex md:hidden flex-col justify-center gap-1 w-8 h-8" onClick={() => setOpen(!open)} aria-label="Menu">
            <span className={`h-[1.5px] bg-c-white block transition-transform duration-200 ${open ? 'rotate-45 translate-x-1 translate-y-1' : ''}`} />
            <span className={`h-[1.5px] bg-c-white block transition-opacity duration-200 ${open ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`h-[1.5px] bg-c-white block transition-transform duration-200 ${open ? '-rotate-45 translate-x-1 -translate-y-1' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <div className="bg-navy/[0.97] backdrop-blur-[14px] border-t border-wave/15 px-6 pt-4 pb-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block py-3 text-mist text-base border-b border-wave/10"
            >{l.label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            className="inline-block mt-4 border border-gold text-gold py-[10px] px-5 rounded-sm font-mono text-[13px]"
          >Hire Me →</a>
        </div>
      )}
    </nav>
  )
}
