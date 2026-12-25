import { useState, useMemo } from 'react'
import { Github, ExternalLink, ArrowRight } from 'lucide-react'
import PropTypes from 'prop-types'
import { PROJECT_CATEGORIES, PROJECTS_DATA } from '../data/projects'
import ProjectModal from './ProjectModal'
import ScrollReveal from './ScrollReveal'

function ProjectCard({ project, onOpenDetails }) {
  return (
    <div className="clean-card p-5 flex flex-col justify-between h-full">
      <div>
        {/* Top: Category & Featured */}
        <div className="flex items-center justify-between text-xs text-[#6B7785] mb-2 font-mono">
          <span>{project.category}</span>
          {project.featured && (
            <span className="text-[#39D98A] font-medium">★ Highlighted</span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-bold font-mono text-[#F1F5F9] mb-2 hover:text-[#39D98A] transition flex items-center gap-1.5">
          <Github size={15} className="text-[#39D98A] shrink-0" />
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="text-left w-full truncate"
          >
            {project.title}
          </button>
        </h3>

        {/* 1-2 simple sentences description */}
        <p className="text-xs sm:text-sm text-[#A1AAB5] leading-relaxed mb-4">
          {project.short}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.map((tech) => (
            <span key={tech} className="clean-tag text-[11px]">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Actions */}
      <div className="pt-3 border-t border-[#26313D] flex items-center justify-between text-xs">
        <button
          type="button"
          onClick={() => onOpenDetails(project)}
          className="text-[#39D98A] hover:underline font-medium inline-flex items-center gap-1"
        >
          <span>Read more</span>
          <ArrowRight size={13} />
        </button>

        <div className="flex items-center gap-3 text-[#A1AAB5]">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="hover:text-white transition inline-flex items-center gap-1 font-mono text-[11px]"
            >
              <Github size={14} />
              <span>Code</span>
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="hover:text-white transition inline-flex items-center gap-1 font-mono text-[11px] text-[#39D98A]"
            >
              <ExternalLink size={14} />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    short: PropTypes.string.isRequired,
    techStack: PropTypes.arrayOf(PropTypes.string).isRequired,
    github: PropTypes.string,
    live: PropTypes.string,
    featured: PropTypes.bool,
  }).isRequired,
  onOpenDetails: PropTypes.func.isRequired,
}

export default function ProjectsAdvanced() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [activeProject, setActiveProject] = useState(null)
  const [visibleCount, setVisibleCount] = useState(6)

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return PROJECTS_DATA.filter((p) => {
      let matchCat = true
      if (filter === 'Featured') {
        matchCat = !!p.featured
      } else if (filter !== 'All') {
        matchCat = p.category === filter
      }

      const matchSearch =
        query === '' ||
        p.title.toLowerCase().includes(query) ||
        p.short.toLowerCase().includes(query) ||
        p.techStack.some((t) => t.toLowerCase().includes(query))
      return matchCat && matchSearch
    })
  }, [filter, search])

  const displayedProjects = filtered.slice(0, visibleCount)

  return (
    <section id="projects" className="py-20 bg-[#10151C] border-t border-[#26313D]" aria-label="My Projects">
      <div className="section-container">
        {/* Section Title */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F1F5F9]">
                My Projects
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#A1AAB5]">
                Public repositories directly from my GitHub account (<a href="https://github.com/Heer9042" target="_blank" rel="noopener noreferrer" className="text-[#39D98A] hover:underline font-mono">@Heer9042</a>). Every card links to its real source code.
              </p>
            </div>

            {/* Simple Search */}
            <div className="w-full sm:w-64">
              <label htmlFor="search-projects" className="sr-only">
                Search projects
              </label>
              <input
                id="search-projects"
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setVisibleCount(6)
                }}
                placeholder="Search projects..."
                className="w-full px-3.5 py-2 rounded-lg bg-[#151C25] border border-[#26313D] text-xs sm:text-sm text-[#F1F5F9] placeholder-[#6B7785] focus:outline-none focus:border-[#39D98A] transition"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filter Buttons */}
        <ScrollReveal delay={0.1}>
          <div className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-thin">
            {PROJECT_CATEGORIES.map((cat) => {
              const isSelected = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat)
                    setVisibleCount(6)
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition border ${
                    isSelected
                      ? 'bg-[#39D98A] text-black border-[#39D98A] font-semibold'
                      : 'bg-[#151C25] text-[#A1AAB5] border-[#26313D] hover:text-white hover:border-[#384858]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedProjects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={(idx % 3) * 0.08} className="h-full">
              <ProjectCard
                project={project}
                onOpenDetails={(p) => setActiveProject(p)}
              />
            </ScrollReveal>
          ))}
        </div>

        {displayedProjects.length === 0 && (
          <div className="text-center py-12 clean-card">
            <p className="text-sm text-[#A1AAB5]">No projects match your search.</p>
            <button
              type="button"
              onClick={() => {
                setFilter('All')
                setSearch('')
              }}
              className="mt-2 text-xs text-[#39D98A] underline"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Load More Button */}
        {filtered.length > visibleCount && (
          <div className="mt-10 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 6, filtered.length))}
              className="px-5 py-2.5 rounded-md bg-[#151C25] border border-[#26313D] text-xs sm:text-sm font-medium text-[#F1F5F9] hover:border-[#384858] transition"
            >
              Show More Projects ({filtered.length - visibleCount} more)
            </button>
            <span className="text-xs text-[#6B7785]">
              Showing {displayedProjects.length} of {filtered.length} projects
            </span>
          </div>
        )}

        {/* Project Details Modal */}
        <ProjectModal
          open={!!activeProject}
          onClose={() => setActiveProject(null)}
          project={activeProject}
        />
      </div>
    </section>
  )
}
