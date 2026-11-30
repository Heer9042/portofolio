import { useState, useMemo } from 'react'
import { SKILLS_DATA, SKILL_CATEGORIES } from '../data/skills'
import { Server, Shield, Globe, Terminal, Cpu, Layers, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import SkillsModal from './SkillsModal'

const DOMAIN_DETAILS = {
  All: {
    icon: Layers,
    label: 'All Disciplines',
    shortName: 'All Domains',
    tagline: 'Comprehensive overview of 40 practical skills across security, systems, development, and networking.',
    count: 40,
  },
  Cybersecurity: {
    icon: Shield,
    label: 'Cybersecurity & Defensive Operations',
    shortName: 'Cybersecurity',
    tagline: 'Defensive security, packet inspection with Wireshark, web security (OWASP Top 10), and TryHackMe labs.',
    count: 11,
  },
  'Server Administration': {
    icon: Server,
    label: 'Server Administration & Infrastructure',
    shortName: 'Server Admin',
    tagline: 'Windows Server 2022/2025, Active Directory Domain Services, Group Policy, and virtualization.',
    count: 9,
  },
  'Web Development': {
    icon: Globe,
    label: 'Full-Stack Web Development',
    shortName: 'Web Dev',
    tagline: 'Modern front-end applications with React and Tailwind, coupled with PHP and MySQL database backends.',
    count: 9,
  },
  Programming: {
    icon: Terminal,
    label: 'Programming & Scripting',
    shortName: 'Programming',
    tagline: 'Custom administrative scripts, system tools, and backend utilities engineered in Python, PowerShell, Batch, and Bash.',
    count: 5,
  },
  'Hardware & Networking': {
    icon: Cpu,
    label: 'Hardware & Network Architecture',
    shortName: 'Hardware & Net',
    tagline: 'Custom PC assembly, hardware diagnostics, IPv4 subnetting, and network troubleshooting.',
    count: 6,
  },
}

const LEVEL_STYLES = {
  'Good Understanding': {
    badge: 'text-[#39D98A] bg-[#39D98A]/10 border-[#39D98A]/30',
    dot: 'bg-[#39D98A]',
  },
  Intermediate: {
    badge: 'text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/30',
    dot: 'bg-[#38BDF8]',
  },
  'Active Practice': {
    badge: 'text-[#A78BFA] bg-[#A78BFA]/10 border-[#A78BFA]/30',
    dot: 'bg-[#A78BFA]',
  },
  Learning: {
    badge: 'text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/30',
    dot: 'bg-[#F59E0B]',
  },
}

export default function Skills() {
  const [selectedFilter, setSelectedFilter] = useState('Core')
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Filter skills for the main page view
  const displayedSkills = useMemo(() => {
    if (selectedFilter === 'Core') {
      return SKILLS_DATA.filter((s) => s.featured)
    }
    return SKILLS_DATA.filter((s) => s.category === selectedFilter)
  }, [selectedFilter])

  return (
    <section id="skills" className="py-20 bg-[#0B0F14]" aria-label="Technical Skills">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#151C25] border border-[#26313D] text-[11px] font-mono text-[#39D98A] uppercase tracking-wider mb-3">
                <Sparkles size={12} />
                <span>Core Competencies • 40 Skills Catalog</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#F1F5F9] tracking-tight">
                Skills
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#A1AAB5] leading-relaxed">
                Practical capabilities across server infrastructure, defensive security, web systems, and networking—acquired through hands-on virtual labs, CTF rooms, and real-world project deployments.
              </p>
            </div>

            {/* CTA to Open Full Skills Catalog Popup */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C25] hover:bg-[#1a232e] border border-[#39D98A]/40 text-[#39D98A] text-xs font-semibold hover:border-[#39D98A] transition shadow-[0_0_15px_rgba(57,217,138,0.08)] group"
              >
                <Layers size={14} className="group-hover:scale-110 transition-transform" />
                <span>View Full Catalog (40 Skills)</span>
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Quick Filter Bar (Core Skills + Domain Selectors) */}
        <ScrollReveal delay={0.08}>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-thin">
            {/* Core Skills Button */}
            <button
              type="button"
              onClick={() => setSelectedFilter('Core')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 ${
                selectedFilter === 'Core'
                  ? 'bg-[#39D98A] text-black shadow-[0_0_15px_rgba(57,217,138,0.2)]'
                  : 'bg-[#151C25] text-[#A1AAB5] border border-[#26313D] hover:text-[#F1F5F9] hover:border-[#384858]'
              }`}
            >
              <Sparkles size={14} className={selectedFilter === 'Core' ? 'text-black' : 'text-[#39D98A]'} />
              <span>Core Skills</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  selectedFilter === 'Core' ? 'bg-black/20 text-black' : 'bg-[#10151C] text-[#39D98A]'
                }`}
              >
                Primary
              </span>
            </button>

            {/* Individual Domain Tabs */}
            {SKILL_CATEGORIES.filter((c) => c !== 'All').map((cat) => {
              const info = DOMAIN_DETAILS[cat]
              if (!info) return null
              const Icon = info.icon
              const isSelected = selectedFilter === cat

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedFilter(cat)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition flex items-center gap-2 shrink-0 ${
                    isSelected
                      ? 'bg-[#151C25] text-[#39D98A] border border-[#39D98A] shadow-[0_0_15px_rgba(57,217,138,0.1)]'
                      : 'bg-[#10151C] text-[#A1AAB5] border border-[#26313D] hover:text-[#F1F5F9] hover:bg-[#151C25]'
                  }`}
                >
                  <Icon size={13} />
                  <span>{info.shortName}</span>
                  <span className="text-[10px] font-mono text-[#6B7785] bg-[#151C25] px-1.5 py-0.2 rounded">
                    {info.count}
                  </span>
                </button>
              )
            })}
          </div>
        </ScrollReveal>

        {/* Active Context Banner */}
        <ScrollReveal delay={0.12}>
          <div className="p-3.5 sm:p-4 rounded-xl bg-[#151C25] border border-[#26313D] mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#10151C] border border-[#26313D] flex items-center justify-center text-[#39D98A] shrink-0">
                {selectedFilter === 'Core' ? <Sparkles size={17} /> : (DOMAIN_DETAILS[selectedFilter]?.icon ? (() => {
                  const Icon = DOMAIN_DETAILS[selectedFilter].icon
                  return <Icon size={17} />
                })() : <Layers size={17} />)}
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-bold text-[#F1F5F9] truncate">
                  {selectedFilter === 'Core' ? 'Core Competencies & Primary Stack' : DOMAIN_DETAILS[selectedFilter]?.label}
                </h3>
                <p className="text-[11px] sm:text-xs text-[#A1AAB5] truncate">
                  {selectedFilter === 'Core'
                    ? 'Highlighted primary technical competencies across cybersecurity, systems administration, and web engineering.'
                    : DOMAIN_DETAILS[selectedFilter]?.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] text-[#8E9CAE] font-mono">
                Showing <strong className="text-[#39D98A] font-semibold">{displayedSkills.length}</strong> skills
              </span>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="text-[11px] font-mono text-[#38BDF8] hover:underline ml-2"
              >
                Browse all 40 →
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Responsive Skill Cards Grid (Showing Top 9 or Category Skills) */}
        <ScrollReveal delay={0.16}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {displayedSkills.map((skill) => {
              const levelConfig = LEVEL_STYLES[skill.level] || LEVEL_STYLES.Learning
              const domainCategoryInfo = DOMAIN_DETAILS[skill.category]
              const CategoryIcon = domainCategoryInfo?.icon || Shield

              return (
                <div
                  key={skill.name}
                  className="bg-[#151C25] border border-[#26313D] rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#39D98A]/50 transition-all duration-200 group hover:shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                >
                  <div>
                    {/* Top Bar: Domain Chip and Level Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#8E9CAE] truncate">
                        <CategoryIcon size={12} className="text-[#39D98A] shrink-0" />
                        <span className="truncate">{skill.category}</span>
                      </span>

                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border inline-flex items-center gap-1.5 shrink-0 font-medium ${levelConfig.badge}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${levelConfig.dot}`} />
                        <span>{skill.level}</span>
                      </span>
                    </div>

                    {/* Skill Name */}
                    <h4 className="text-sm sm:text-base font-bold text-[#F1F5F9] group-hover:text-[#39D98A] transition-colors mb-2">
                      {skill.name}
                    </h4>

                    {/* Practical Description */}
                    <p className="text-xs text-[#A1AAB5] leading-relaxed mb-3">
                      {skill.description}
                    </p>
                  </div>

                  {/* Practical Keyword Tags */}
                  {skill.tags && skill.tags.length > 0 && (
                    <div className="pt-3 border-t border-[#26313D]/60 flex flex-wrap gap-1.5 mt-1">
                      {skill.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono bg-[#10151C] text-[#8E9CAE] border border-[#26313D] px-1.5 py-0.5 rounded hover:text-[#F1F5F9] transition"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </ScrollReveal>

        {/* "Show More / Pop Box" Interactive Callout Card */}
        <ScrollReveal delay={0.2}>
          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[#151C25] via-[#121922] to-[#151C25] border border-[#39D98A]/30 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-[0_4px_25px_rgba(0,0,0,0.4)]">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#10151C] border border-[#39D98A]/40 flex items-center justify-center text-[#39D98A] shrink-0">
                <Layers size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base sm:text-lg font-bold text-[#F1F5F9]">
                    Explore Full Skills Catalog ({SKILLS_DATA.length} Skills)
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#39D98A]/20 text-[#39D98A] text-[10px] font-mono font-semibold">
                    Interactive Popup
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#A1AAB5] leading-relaxed max-w-xl">
                  Inspect the complete repository of {SKILLS_DATA.length} technical skills across 5 domains—including Cloud Security (CWL-CSF), Blue Team (CWL-BTF), Linux Server Administration, DVWA testing, and hardware architecture with instant search and filters.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#39D98A] text-black font-semibold text-xs sm:text-sm hover:bg-[#34c77e] transition shrink-0 shadow-[0_0_20px_rgba(57,217,138,0.25)] group cursor-pointer"
            >
              <span>Open All Skills Dialog</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </ScrollReveal>

        {/* Honest Proficiency Standards Legend */}
        <div className="mt-8 pt-6 border-t border-[#26313D] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#6B7785]">
          <div className="flex items-center gap-2 font-medium text-[#A1AAB5]">
            <CheckCircle2 size={14} className="text-[#39D98A] shrink-0" />
            <span className="text-xs font-semibold text-[#F1F5F9]">Honest Proficiency Standards:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-[11px]">
            <div className="flex items-center gap-1.5 bg-[#151C25] px-2.5 py-1.5 rounded-lg border border-[#26313D]">
              <span className="w-2 h-2 rounded-full bg-[#39D98A] shrink-0" />
              <span><strong className="text-[#F1F5F9]">Good Understanding:</strong> Core lab &amp; setup mastery</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#151C25] px-2.5 py-1.5 rounded-lg border border-[#26313D]">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0" />
              <span><strong className="text-[#F1F5F9]">Intermediate:</strong> Project &amp; tool experience</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#151C25] px-2.5 py-1.5 rounded-lg border border-[#26313D]">
              <span className="w-2 h-2 rounded-full bg-[#A78BFA] shrink-0" />
              <span><strong className="text-[#F1F5F9]">Active Practice:</strong> CTF rooms &amp; ongoing labs</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#151C25] px-2.5 py-1.5 rounded-lg border border-[#26313D]">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] shrink-0" />
              <span><strong className="text-[#F1F5F9]">Learning:</strong> Studying concepts &amp; theory</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full All-Skills Pop Box / Modal Dialog */}
      <SkillsModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  )
}
