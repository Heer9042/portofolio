import { GraduationCap, Shield, Server, Code, MapPin, User, Award, Globe } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

export default function About() {
  const quickFacts = [
    { label: 'Location', value: 'Surat, Gujarat, India', icon: MapPin },
    { label: 'Education', value: 'MCA (Pursuing) • BCA (7.09 CGPA)', icon: GraduationCap },
    { label: 'Certifications', value: 'CWL-CSF & CWL-BTF Certified', icon: Award },
    { label: 'Open Source', value: '25+ Public Repositories', icon: Code },
  ]

  const pillars = [
    {
      title: 'Defensive Security & Forensics',
      desc: 'Packet analysis with Wireshark, OWASP Top 10 vulnerability testing on DVWA, and active lab problem-solving on TryHackMe.',
      icon: Shield,
    },
    {
      title: 'Systems & Active Directory',
      desc: 'Configuring Windows Server 2022/2025, domain controllers, GPO security baselines, DNS/DHCP, and VMware virtual subnets.',
      icon: Server,
    },
    {
      title: 'Full-Stack Web Development',
      desc: 'Building responsive front-end user interfaces with React and Tailwind CSS, coupled with secure PHP and MySQL database backends.',
      icon: Globe,
    },
  ]

  const principles = [
    {
      title: 'Lab-Verified Practice',
      desc: 'Every security concept and policy is tested and verified in isolated virtual lab environments.',
    },
    {
      title: 'Security by Design',
      desc: 'Prioritizing input sanitization, least-privilege permissions, and defensive error handling from day one.',
    },
    {
      title: 'Continuous Progression',
      desc: 'Regularly solving CTF rooms, reviewing attack write-ups, and advancing enterprise defense skills.',
    },
  ]

  return (
    <section id="about" className="py-20 bg-[#10151C] border-y border-[#26313D]" aria-label="About Me">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#151C25] border border-[#26313D] text-[11px] font-mono text-[#39D98A] uppercase tracking-wider mb-3">
              <User size={12} />
              <span>Personal Profile</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#F1F5F9] tracking-tight">
              About Me
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#A1AAB5] leading-relaxed">
              A security-minded technologist focused on enterprise infrastructure, defensive cybersecurity operations, and practical software engineering.
            </p>
          </div>
        </ScrollReveal>

        {/* Main Content Grid: Bio & Focus Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* Left Column: Bio & Quick Facts (7 cols) */}
          <ScrollReveal delay={0.08} className="lg:col-span-7 h-full">
            <div className="bg-[#151C25] border border-[#26313D] rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-lg sm:text-xl font-bold font-heading text-[#F1F5F9] mb-4">
                  Passionate about infrastructure, security, and building reliable tools.
                </h3>
                
                <div className="space-y-3.5 text-xs sm:text-sm text-[#A1AAB5] leading-relaxed">
                  <p>
                    I&apos;m <strong className="text-[#F1F5F9]">Heer Patel</strong>, an aspiring cybersecurity specialist and systems enthusiast based in Surat, Gujarat. Currently pursuing my <strong className="text-[#39D98A]">Master of Computer Applications (MCA)</strong> after graduating with a <strong className="text-[#F1F5F9]">BCA (CGPA: 7.09 / 10.00)</strong>, I focus on combining defensive security with practical systems administration.
                  </p>
                  <p>
                    My practical work centers around enterprise Windows Server administration (Active Directory Domain Services, Group Policy, DNS/DHCP), live network packet analysis using Wireshark, and defensive web testing against OWASP Top 10 vulnerabilities. Certified in Cloud Security Fundamentals (CSF) and Blue Team Fundamentals (BTF), I prioritize verified laboratory testing over theoretical claims.
                  </p>
                  <p>
                    Alongside security operations, I actively develop open-source web applications and software tools with React.js, modern JavaScript, Tailwind CSS, PHP, and MySQL—maintaining over 25 public repositories on GitHub.
                  </p>
                </div>
              </div>

              {/* Quick Facts Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-6 mt-6 border-t border-[#26313D]/60">
                {quickFacts.map((fact) => {
                  const Icon = fact.icon
                  return (
                    <div
                      key={fact.label}
                      className="p-2.5 rounded-xl bg-[#10151C] border border-[#26313D] flex items-center gap-2.5"
                    >
                      <div className="w-7 h-7 rounded-lg bg-[#151C25] border border-[#26313D] flex items-center justify-center text-[#39D98A] shrink-0">
                        <Icon size={14} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono text-[#6B7785] uppercase">{fact.label}</div>
                        <div className="text-xs font-semibold text-[#F1F5F9] truncate">{fact.value}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Core Pillars (5 cols) */}
          <ScrollReveal delay={0.14} className="lg:col-span-5 h-full">
            <div className="flex flex-col gap-4 h-full">
              {pillars.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div
                    key={pillar.title}
                    className="bg-[#151C25] border border-[#26313D] rounded-2xl p-5 flex-1 flex flex-col justify-center group hover:border-[#39D98A]/40 transition"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-[#10151C] border border-[#26313D] text-[#39D98A] flex items-center justify-center shrink-0">
                        <Icon size={16} />
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-[#F1F5F9] group-hover:text-[#39D98A] transition-colors">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#A1AAB5] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Row: Guiding Principles */}
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {principles.map((pr, idx) => (
              <div
                key={pr.title}
                className="p-4 rounded-xl bg-[#151C25] border border-[#26313D] flex items-start gap-3"
              >
                <div className="w-6 h-6 rounded-md bg-[#10151C] border border-[#26313D] text-[#39D98A] flex items-center justify-center shrink-0 mt-0.5 text-xs font-mono font-bold">
                  0{idx + 1}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#F1F5F9] mb-1 flex items-center gap-1.5">
                    <span>{pr.title}</span>
                  </h4>
                  <p className="text-xs text-[#A1AAB5] leading-relaxed">
                    {pr.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
