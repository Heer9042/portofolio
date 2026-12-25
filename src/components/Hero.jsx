import { m, useReducedMotion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Github, Linkedin, Mail, ArrowRight, Download, MapPin, GraduationCap } from 'lucide-react'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="pt-28 pb-16 md:pt-36 md:pb-24 relative overflow-hidden"
      aria-label="Hero"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Introduction & Links */}
          <m.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151C25] border border-[#26313D] text-xs text-[#39D98A] font-mono mb-4 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39D98A] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39D98A]"></span>
              </span>
              <span>Pursuing MCA · Open to Opportunities</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-[#F1F5F9] tracking-tight leading-tight">
              Hello, I&apos;m <span className="text-[#39D98A]">Heer Patel</span>.
            </h1>

            <div className="mt-3 text-lg sm:text-xl font-medium text-[#A1AAB5]">
              Aspiring Cybersecurity Professional &amp; Ethical Hacking Enthusiast
            </div>

            {/* Subtle, natural rotating phrase */}
            <div className="mt-2 text-sm text-[#39D98A] font-mono">
              <span>Focus: </span>
              {reduceMotion ? (
                <span>Cybersecurity and infrastructure</span>
              ) : (
                <TypeAnimation
                  sequence={[
                    'Cybersecurity Learner',
                    2000,
                    'Server & System Administration',
                    2000,
                    'Web Development (React & PHP)',
                    2000,
                    'Ethical Hacking Practice',
                    2000,
                  ]}
                  speed={40}
                  wrapper="span"
                  repeat={Infinity}
                />
              )}
            </div>

            {/* Exact requested natural paragraph */}
            <p className="mt-5 text-[#A1AAB5] text-base leading-relaxed max-w-2xl">
              I&apos;m currently pursuing MCA. I enjoy learning about cybersecurity,
              working with computer systems, and building websites. I like trying new tools and solving
              problems through practical work.
            </p>

            {/* Simple, clean buttons with interactive effects */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="btn-primary"
              >
                <span>View My Projects</span>
                <ArrowRight size={15} />
              </a>

              <a
                href={import.meta.env.BASE_URL + 'Resume.pdf'}
                download="Heer_Patel_Resume.pdf"
                className="btn-secondary"
              >
                <Download size={15} className="text-[#39D98A]" />
                <span>ATS Resume</span>
              </a>

              <a
                href={import.meta.env.BASE_URL + 'Resume-Designed.pdf'}
                download="Heer_Patel_Resume_Designed.pdf"
                className="btn-secondary"
              >
                <span>Designed Resume</span>
                <Download size={15} />
              </a>
              <a
                href="#contact"
                className="btn-secondary text-[#A1AAB5]"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Direct Social Links */}
            <div className="mt-8 pt-6 border-t border-[#26313D] flex items-center gap-5 text-sm text-[#A1AAB5]">
              <span className="text-xs uppercase tracking-wider text-[#6B7785]">Profiles:</span>
              <a
                href="https://github.com/Heer9042"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#39D98A] transition inline-flex items-center gap-1.5"
                aria-label="GitHub Profile"
              >
                <Github size={17} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/heerpatel9042"
                target="_blank"
                rel="noopener"
                className="hover:text-[#39D98A] transition inline-flex items-center gap-1.5"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={17} />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:heerpatel904242@gmail.com"
                className="hover:text-[#39D98A] transition inline-flex items-center gap-1.5"
                aria-label="Email Heer Patel"
              >
                <Mail size={17} />
                <span>Email</span>
              </a>
            </div>
          </m.div>

          {/* Right Column: Clean, Real Portrait Photo of Heer Patel */}
          <m.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-sm clean-card p-4 sm:p-5 relative group">
              {/* Subtle ambient backglow */}
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-[#39D98A]/15 to-[#38BDF8]/15 blur-lg opacity-40 group-hover:opacity-75 transition duration-500 -z-10" />

              {/* Clean Circular Photo */}
              <div className="mx-auto w-60 h-60 sm:w-64 sm:h-64 rounded-full overflow-hidden shadow-md">
                <img
                  src={import.meta.env.BASE_URL + 'myimage.png'}
                  alt="Heer Patel"
                  className="w-full h-full object-cover rounded-full group-hover:scale-[1.02] transition duration-300"
                  loading="eager"
                />
              </div>

              {/* Personal Details Tag */}
              <div className="mt-4 pt-3 border-t border-[#26313D] flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#F1F5F9]">Heer Patel</h2>
                  <div className="text-xs text-[#A1AAB5] flex items-center gap-1.5 mt-0.5">
                    <GraduationCap size={13} className="text-[#39D98A]" />
                    <span>Pursuing MCA</span>
                  </div>
                </div>

                <div className="text-right text-xs text-[#6B7785] flex items-center gap-1">
                  <MapPin size={13} className="text-[#39D98A]" />
                  <span>Surat, India</span>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}
