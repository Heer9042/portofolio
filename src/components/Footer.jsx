import { useState, useEffect } from 'react'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ]

  useEffect(() => {
    function handleScroll() {
      setShowScrollTop(window.scrollY > 350)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <footer className="bg-[#0B0F14] border-t border-[#26313D] pt-12 pb-8 text-[#A1AAB5]">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
            {/* Left: Bio & positioning */}
            <div className="md:col-span-6 space-y-2">
              <h3 className="text-base font-bold font-heading text-[#F1F5F9]">
                Heer Patel
              </h3>
              <p className="text-xs sm:text-sm text-[#A1AAB5] max-w-md leading-relaxed">
                MCA Student &amp; Cybersecurity Enthusiast focused on web security, IT infrastructure, and building reliable applications.
              </p>
              <p className="text-xs text-[#6B7785] pt-1">
                Surat, Gujarat, India
              </p>
            </div>

            {/* Middle: Quick Links */}
            <div className="md:col-span-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#F1F5F9] mb-2.5">
                Quick Links
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`} className="hover:text-[#39D98A] transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Socials */}
            <div className="md:col-span-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#F1F5F9] mb-2.5">
                Connect
              </div>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <a
                    href="https://github.com/Heer9042"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#39D98A] transition-colors inline-flex items-center gap-2"
                  >
                    <Github size={14} />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/heerpatel9042"
                    target="_blank"
                    rel="noopener"
                    className="hover:text-[#39D98A] transition-colors inline-flex items-center gap-2"
                  >
                    <Linkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:heerpatel904242@gmail.com"
                    className="hover:text-[#39D98A] transition-colors inline-flex items-center gap-2"
                  >
                    <Mail size={14} />
                    <span>Email</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-6 border-t border-[#26313D] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B7785]">
            <div>
              © 2026 Heer Patel. All rights reserved.
            </div>

            {/* Properly styled Footer Back to Top Button */}
            <button
              type="button"
              onClick={scrollToTop}
              className="px-3.5 py-1.5 rounded-lg bg-[#151C25] border border-[#26313D] text-xs font-mono text-[#A1AAB5] hover:text-[#39D98A] hover:border-[#39D98A]/50 transition-all flex items-center gap-2 group cursor-pointer shadow-sm hover:shadow-[0_0_15px_rgba(57,217,138,0.15)]"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={13} className="text-[#39D98A] group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button (Visible whenever user scrolls down) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-xl bg-[#151C25]/95 backdrop-blur-md border border-[#26313D] text-[#A1AAB5] hover:text-[#39D98A] hover:border-[#39D98A]/50 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(57,217,138,0.25)] transition-all duration-200 group cursor-pointer flex items-center justify-center animate-fade-in"
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUp size={17} className="text-[#39D98A] group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}
    </>
  )
}
