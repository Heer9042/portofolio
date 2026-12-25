import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { m, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(() => (typeof window !== 'undefined' ? window.scrollY > 20 : false))
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { root: null, rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    )

    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const overflow = document.body.style.overflow
    function handleResize() {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener('change', handleResize)
    document.body.style.overflow = 'hidden'
    return () => {
      desktop.removeEventListener('change', handleResize)
      document.body.style.overflow = overflow
    }
  }, [open])

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') closeMenu()
    }
    if (open) window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  function closeMenu() {
    setOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <header className="fixed w-full z-40 top-0 left-0 right-0">
      <nav
        className={`w-full transition-all duration-200 ${
          scrolled
            ? 'bg-[#0B0F14]/95 backdrop-blur-md border-b border-[#26313D] py-3'
            : 'bg-transparent border-b border-transparent py-4'
        }`}
        aria-label="Main Navigation"
      >
        <div className="section-container flex items-center justify-between gap-4">
          {/* Logo / Name */}
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="text-base sm:text-lg font-bold font-heading text-[#F1F5F9] hover:text-[#39D98A] transition-colors"
          >
            Heer Patel
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <ul className="flex items-center gap-1 text-sm font-medium">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`px-3 py-1.5 rounded-md transition-colors ${
                        isActive
                          ? 'text-[#39D98A] bg-[#39D98A]/10 border border-[#39D98A]/30 font-semibold shadow-sm'
                          : 'text-[#A1AAB5] hover:text-white hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>

            <a
              href="#contact"
              className="ml-3 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-[#39D98A] text-black hover:bg-[#39D98A]/90 transition"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(!open)}
              className="p-2 rounded-md bg-[#151C25] border border-[#26313D] text-[#F1F5F9]"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close Menu' : 'Open Menu'}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {open && (
            <m.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto bg-[#10151C] border-b border-[#26313D] px-4 py-4"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = active === link.id
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={closeMenu}
                        className={`block px-3 py-2.5 rounded-md text-sm font-medium transition ${
                          isActive
                            ? 'text-[#39D98A] bg-[#39D98A]/10 font-semibold'
                            : 'text-[#A1AAB5] hover:text-white'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-4 pt-3 border-t border-[#26313D]">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="block w-full text-center py-2.5 rounded-md bg-[#39D98A] text-black font-semibold text-sm"
                >
                  Get in Touch
                </a>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
