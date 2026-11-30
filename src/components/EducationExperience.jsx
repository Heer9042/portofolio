import {
  GraduationCap,
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Shield,
  Code,
  Server,
  Award,
  Cpu,
} from 'lucide-react'
import ScrollReveal from './ScrollReveal'

export default function EducationExperience() {
  const experienceItems = [
    {
      role: 'Defensive Security & Virtual Labs',
      organization: 'TryHackMe & Lab Environments',
      period: '2026 — Present',
      icon: Shield,
      desc: 'Hands-on defensive cybersecurity, network traffic analysis, and virtual lab hardening.',
      points: [
        'Captured and inspected live network packets with Wireshark to analyze DNS and TCP streams.',
        'Tested OWASP Top 10 vulnerabilities (SQLi, XSS, IDOR) in local DVWA lab environments.',
        'Solved CTF practice rooms and completed Blue Team (BTF) & Cloud Security (CSF) certifications.',
      ],
      tags: ['Wireshark', 'DVWA', 'Nmap', 'TryHackMe'],
    },
    {
      role: 'Active Directory & Windows Server',
      organization: 'Virtual Enterprise Lab',
      period: '2026 — Present',
      icon: Server,
      desc: 'Deploying Windows Server 2022/2025, domain services, and centralized group policy baselines.',
      points: [
        'Configured Windows Server domain controllers with forward/reverse DNS zones and DHCP.',
        'Managed Active Directory users, security groups, and organizational units (OUs).',
        'Enforced Group Policy (GPO) rules for password complexity and system security baselines.',
      ],
      tags: ['Windows Server', 'Active Directory', 'GPO', 'VMware'],
    },
    {
      role: 'Full-Stack Web Development',
      organization: 'Independent Projects (GitHub @Heer9042)',
      period: '2024 — Present',
      icon: Code,
      desc: 'Designing and building responsive user interfaces, RESTful APIs, and secure web applications.',
      points: [
        'Developed modular, responsive web applications using React.js, Tailwind CSS, and Vite.',
        'Implemented server-side backends with PHP and MySQL, enforcing prepared statements and input validation.',
        'Published and maintained 25+ public repositories on GitHub with clean code and component architecture.',
      ],
      tags: ['React.js', 'Tailwind CSS', 'JavaScript', 'PHP', 'MySQL', 'REST APIs'],
    },
    {
      role: 'Hardware Diagnostics & Networking',
      organization: 'Hardware Bench & Lab Topologies',
      period: '2024 — Present',
      icon: Cpu,
      desc: 'Custom PC assembly, component stress-testing, and local IPv4 network configuration.',
      points: [
        'Assembled custom desktop systems and diagnosed RAM/SSD faults using MemTest86.',
        'Calculated and configured IPv4 subnets, router settings, and local area network connections.',
        'Created custom WinPE boot environments for bare-metal imaging and system recovery.',
      ],
      tags: ['PC Assembly', 'MemTest86', 'IPv4 Subnetting', 'TCP/IP'],
    },
  ]

  const educationItems = [
    {
      degree: 'Master of Computer Applications (MCA)',
      status: 'Currently Pursuing',
      period: '2024 — Present',
      location: 'Surat, Gujarat, India',
      grade: 'In Progress',
      focus: 'Advanced computer applications, enterprise network infrastructure, web engineering, and enterprise information security.',
      highlights: [
        'Advanced system design and software architectures',
        'Enterprise server technologies & active directory systems',
        'Practical cybersecurity, lab simulations, and threat mitigation',
      ],
      current: true,
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      status: 'Completed / Graduated',
      period: '2021 — 2024',
      location: 'Veer Narmad South Gujarat University (VNSGU), Surat',
      grade: 'CGPA: 7.09 / 10.00',
      focus: 'Comprehensive foundation in computer science, core programming, data structures, relational databases, and software fundamentals.',
      highlights: [
        'Core programming languages: C, C++, Java, PHP, and Python',
        'Database management systems (MySQL, SQL queries, normalization)',
        'Operating systems, networking principles, and computer hardware diagnostics',
      ],
      current: false,
    },
    {
      degree: 'Higher Secondary Certificate (HSC - 12th Grade)',
      status: 'Completed',
      period: '2021 — 2023',
      location: 'Shree Vasishtha Vidhyalaya, Surat, Gujarat',
      grade: 'Score: 56% (Commerce Stream)',
      focus: 'Accountancy, business administration, economics, and foundation in business computing.',
      highlights: [
        'Commerce and business analytical fundamentals',
        'Problem solving and structured business communication',
      ],
      current: false,
    },
    {
      degree: 'Secondary School Certificate (SSC - 10th Grade)',
      status: 'Completed',
      period: '2019 — 2021',
      location: 'Shree Vasishtha Vidhyalaya, Surat, Gujarat',
      grade: 'Score: 65%',
      focus: 'Core school curriculum covering mathematics, science, social studies, languages, and general computer literacy.',
      highlights: [
        'Strong foundational analytical and mathematical skills',
        'General science and computer applications basics',
      ],
      current: false,
    },
  ]

  return (
    <div className="bg-[#0B0F14] border-t border-[#26313D]">
      {/* 1. Practical Experience Section */}
      <section id="experience" className="py-20 border-b border-[#26313D]" aria-label="Practical Experience">
        <div className="section-container">
          {/* Header */}
          <ScrollReveal>
            <div className="max-w-2xl mb-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#151C25] border border-[#26313D] text-[11px] font-mono text-[#39D98A] uppercase tracking-wider mb-3">
                <Briefcase size={12} />
                <span>Hands-On Practice</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#F1F5F9] tracking-tight">
                Practical Experience
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#A1AAB5] leading-relaxed">
                Practical experience gained through virtualized labs, open-source projects, and systems administration.
              </p>
            </div>
          </ScrollReveal>

          {/* Experience Grid: Simple, Short, 2x2 layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {experienceItems.map((item, idx) => {
              const Icon = item.icon
              return (
                <ScrollReveal key={item.role} delay={idx * 0.08} className="h-full">
                  <div className="bg-[#151C25] border border-[#26313D] rounded-xl p-5 sm:p-6 flex flex-col justify-between h-full group hover:border-[#39D98A]/40 transition">
                    <div>
                      {/* Top Bar: Org & Period */}
                      <div className="flex items-center justify-between text-xs font-mono text-[#8E9CAE] mb-3">
                        <span className="text-[#38BDF8] font-medium">{item.organization}</span>
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          <span>{item.period}</span>
                        </span>
                      </div>

                      {/* Title + Icon */}
                      <div className="flex items-center gap-3 mb-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#10151C] border border-[#26313D] text-[#39D98A] flex items-center justify-center shrink-0">
                          <Icon size={16} />
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-[#F1F5F9] group-hover:text-[#39D98A] transition-colors leading-snug">
                          {item.role}
                        </h3>
                      </div>

                      {/* Short Description */}
                      <p className="text-xs text-[#A1AAB5] leading-relaxed mb-4">
                        {item.desc}
                      </p>

                      {/* Short Bullets */}
                      <ul className="space-y-2 mb-4 pt-3 border-t border-[#26313D]/60 text-xs text-[#CBD5E1]">
                        {item.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <CheckCircle2 size={13} className="text-[#39D98A] shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Simple Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#26313D]/60">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono bg-[#10151C] text-[#8E9CAE] border border-[#26313D] px-2 py-0.5 rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 2. Education Section */}
      <section id="education" className="py-20" aria-label="Education Background">
        <div className="section-container">
          <ScrollReveal className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#151C25] border border-[#26313D] text-[11px] font-mono text-[#39D98A] uppercase tracking-wider mb-2.5">
              <GraduationCap size={12} />
              <span>Academic Background</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F1F5F9]">
              Education
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A1AAB5]">
              My formal academic degrees, university records, and educational qualifications.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationItems.map((edu, idx) => (
              <ScrollReveal key={edu.degree} delay={idx * 0.1} className="h-full">
                <div className="clean-card p-6 sm:p-7 flex flex-col justify-between h-full relative overflow-hidden group hover:border-[#384858] transition">
                  {edu.current ? (
                    <div className="absolute top-0 right-0 bg-[#39D98A] text-black font-semibold text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-bl-lg">
                      In Progress
                    </div>
                  ) : (
                    <div className="absolute top-0 right-0 bg-[#151C25] border-l border-b border-[#26313D] text-[#39D98A] font-semibold text-[10px] font-mono px-2.5 py-1 rounded-bl-lg">
                      {edu.grade}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#39D98A] mb-2">
                      <div className="flex items-center gap-1.5">
                        <GraduationCap size={15} />
                        <span>{edu.status}</span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold font-heading text-[#F1F5F9] mb-1.5 leading-snug">
                      {edu.degree}
                    </h3>

                    {edu.grade && !edu.current && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#10151C] border border-[#26313D] text-xs font-mono text-[#39D98A] font-semibold mb-3">
                        <Award size={12} />
                        <span>{edu.grade}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7785] mb-4 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar size={13} />
                        <span>{edu.period}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={13} />
                        <span className="truncate max-w-[220px]">{edu.location}</span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#A1AAB5] leading-relaxed mb-4">
                      {edu.focus}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#26313D]">
                    <div className="text-xs font-semibold text-[#F1F5F9] mb-2">
                      Curriculum Highlights:
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#A1AAB5]">
                      {edu.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 size={13} className="text-[#39D98A] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
