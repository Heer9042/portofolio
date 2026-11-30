import { useState, useMemo, useEffect } from 'react'
import PropTypes from 'prop-types'
import { X, Search, SlidersHorizontal, Shield, Server, Globe, Terminal, Cpu, Layers, Sparkles, CheckCircle2 } from 'lucide-react'
import { SKILLS_DATA, SKILL_CATEGORIES } from '../data/skills'

const DOMAIN_DETAILS = {
  All: {
    icon: Layers,
    label: 'All Disciplines',
    shortName: 'All Domains',
  },
  Cybersecurity: {
    icon: Shield,
    label: 'Cybersecurity & Defense',
    shortName: 'Cybersecurity',
  },
  'Server Administration': {
    icon: Server,
    label: 'Server Administration',
    shortName: 'Server Admin',
  },
  'Web Development': {
    icon: Globe,
    label: 'Web Development',
    shortName: 'Web Dev',
  },
  Programming: {
    icon: Terminal,
    label: 'Programming & Scripting',
    shortName: 'Programming',
  },
  'Hardware & Networking': {
    icon: Cpu,
    label: 'Hardware & Networking',
    shortName: 'Hardware & Net',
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

const PROFICIENCY_LEVELS = [
  'All',
  'Good Understanding',
  'Intermediate',
  'Active Practice',
  'Learning',
]

export default function SkillsModal({ open, onClose }) {
  const [activeDomain, setActiveDomain] = useState('All')
  const [activeLevel, setActiveLevel] = useState('All')
  const [search, setSearch] = useState('')

  // Lock body scroll when modal is open
  useEffect(() => {
    if (open) {
      const originalOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = originalOverflow
      }
    }
  }, [open])

  // Support ESC key to close
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && open) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  // Filter skills
  const filteredSkills = useMemo(() => {
    return SKILLS_DATA.filter((skill) => {
      if (activeDomain !== 'All' && skill.category !== activeDomain) {
        return false
      }
      if (activeLevel !== 'All' && skill.level !== activeLevel) {
        return false
      }
      if (search.trim() !== '') {
        const q = search.toLowerCase()
        const matchesName = skill.name.toLowerCase().includes(q)
        const matchesCat = skill.category.toLowerCase().includes(q)
        const matchesDesc = skill.description.toLowerCase().includes(q)
        const matchesTags = skill.tags?.some((t) => t.toLowerCase().includes(q))
        return matchesName || matchesCat || matchesDesc || matchesTags
      }
      return true
    })
  }, [activeDomain, activeLevel, search])

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = { All: SKILLS_DATA.length }
    SKILLS_DATA.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1
    })
    return counts
  }, [])

  const handleReset = () => {
    setActiveDomain('All')
    setActiveLevel('All')
    setSearch('')
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close skills dialog"
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
      />

      {/* Modal Dialog Box */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="all-skills-title"
        className="relative z-10 w-full max-w-5xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#111720] border border-[#26313D] shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-[#26313D] bg-[#151C25] shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#10151C] border border-[#26313D] text-[10px] font-mono text-[#39D98A] uppercase tracking-wider mb-2">
                <Sparkles size={11} />
                <span>Complete Technical Catalog • {SKILLS_DATA.length} Competencies</span>
              </div>
              <h2 id="all-skills-title" className="text-xl sm:text-2xl font-bold font-heading text-[#F1F5F9]">
                All Technical Skills &amp; Proficiencies
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#A1AAB5] max-w-2xl leading-relaxed">
                Filter and inspect all {SKILLS_DATA.length} verified competencies across cybersecurity, systems administration, web development, programming, and networking.
              </p>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="p-2 rounded-lg bg-[#10151C] border border-[#26313D] text-[#A1AAB5] hover:text-white hover:border-[#384858] transition shrink-0"
            >
              <X size={18} />
            </button>
          </div>

          {/* Controls: Search + Domain Tabs + Level Filters */}
          <div className="mt-5 space-y-3">
            {/* Search Input */}
            <div className="relative">
              <label htmlFor="modal-search-skills" className="sr-only">
                Search all skills
              </label>
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7785]" />
              <input
                id="modal-search-skills"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tools, frameworks, protocols, tags (e.g. Wireshark, Active Directory, OWASP, React)..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#10151C] border border-[#26313D] text-xs sm:text-sm text-[#F1F5F9] placeholder-[#6B7785] focus:outline-none focus:border-[#39D98A] transition"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7785] hover:text-white"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Domain Tabs Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
              {SKILL_CATEGORIES.map((cat) => {
                const info = DOMAIN_DETAILS[cat] || DOMAIN_DETAILS.All
                const Icon = info.icon
                const count = categoryCounts[cat] || 0
                const isSelected = activeDomain === cat

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveDomain(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 shrink-0 ${
                      isSelected
                        ? 'bg-[#39D98A] text-black font-semibold shadow-sm'
                        : 'bg-[#10151C] text-[#A1AAB5] border border-[#26313D] hover:text-[#F1F5F9] hover:bg-[#151C25]'
                    }`}
                  >
                    <Icon size={13} />
                    <span>{info.shortName}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                        isSelected ? 'bg-black/20 text-black' : 'bg-[#151C25] text-[#6B7785]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Level Chips + Counter */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                <span className="text-[11px] font-mono text-[#6B7785] flex items-center gap-1 mr-1 shrink-0">
                  <SlidersHorizontal size={11} />
                  <span>Proficiency:</span>
                </span>
                {PROFICIENCY_LEVELS.map((lvl) => {
                  const isSelected = activeLevel === lvl
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setActiveLevel(lvl)}
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium transition shrink-0 ${
                        isSelected
                          ? 'bg-[#151C25] text-[#39D98A] border border-[#39D98A]/50 font-semibold'
                          : 'bg-transparent text-[#8E9CAE] hover:text-[#F1F5F9] border border-transparent hover:border-[#26313D]'
                      }`}
                    >
                      {lvl}
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center gap-2 text-[11px] font-mono text-[#8E9CAE]">
                <span>
                  Showing <strong className="text-[#39D98A]">{filteredSkills.length}</strong> of {SKILLS_DATA.length}
                </span>
                {(activeDomain !== 'All' || activeLevel !== 'All' || search) && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-[#38BDF8] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#0B0F14]/70">
          {filteredSkills.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {filteredSkills.map((skill) => {
                const levelConfig = LEVEL_STYLES[skill.level] || LEVEL_STYLES.Learning
                const domainCategoryInfo = DOMAIN_DETAILS[skill.category]
                const CategoryIcon = domainCategoryInfo?.icon || Shield

                return (
                  <div
                    key={skill.name}
                    className="bg-[#151C25] border border-[#26313D] rounded-xl p-4 flex flex-col justify-between hover:border-[#39D98A]/40 transition group"
                  >
                    <div>
                      {/* Top Bar: Domain and Level Badge */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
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
                      <h3 className="text-sm sm:text-base font-bold text-[#F1F5F9] group-hover:text-[#39D98A] transition-colors mb-1.5">
                        {skill.name}
                      </h3>

                      {/* Practical Description */}
                      <p className="text-xs text-[#A1AAB5] leading-relaxed mb-3">
                        {skill.description}
                      </p>
                    </div>

                    {/* Tags */}
                    {skill.tags && skill.tags.length > 0 && (
                      <div className="pt-2.5 border-t border-[#26313D]/60 flex flex-wrap gap-1.5 mt-1">
                        {skill.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono bg-[#10151C] text-[#8E9CAE] border border-[#26313D] px-1.5 py-0.5 rounded"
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
          ) : (
            <div className="text-center py-16 px-4 bg-[#151C25] border border-[#26313D] rounded-2xl">
              <div className="w-12 h-12 rounded-full bg-[#10151C] border border-[#26313D] flex items-center justify-center mx-auto text-[#6B7785] mb-3">
                <Search size={20} />
              </div>
              <h3 className="text-base font-bold text-[#F1F5F9]">No skills matched your criteria</h3>
              <p className="text-xs text-[#A1AAB5] mt-1.5 max-w-sm mx-auto">
                No competencies found matching your search query and filter combination.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 px-4 py-2 rounded-xl bg-[#10151C] border border-[#39D98A]/50 text-xs text-[#39D98A] font-semibold hover:bg-[#39D98A]/10 transition"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer / Honest Standards Notice */}
        <div className="p-3 sm:p-4 bg-[#151C25] border-t border-[#26313D] flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B7785] shrink-0">
          <div className="flex items-center gap-1.5 text-[#A1AAB5]">
            <CheckCircle2 size={13} className="text-[#39D98A]" />
            <span className="text-[11px]">Honest ratings reflect verified hands-on lab environments and project repositories.</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#10151C] border border-[#26313D] text-xs font-semibold text-[#F1F5F9] hover:bg-[#26313D] transition ml-auto"
          >
            Close Catalog
          </button>
        </div>
      </div>
    </div>
  )
}

SkillsModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
}
