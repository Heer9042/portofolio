import PropTypes from 'prop-types'
import { X, Github, ExternalLink } from 'lucide-react'

export default function ProjectModal({ open, onClose, project }) {
  if (!open || !project) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="relative z-10 w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-xl bg-[#151C25] border border-[#26313D] shadow-2xl p-6 sm:p-7"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 p-2 rounded-md bg-[#10151C] border border-[#26313D] text-[#A1AAB5] hover:text-white transition"
        >
          <X size={16} />
        </button>

        {/* Category */}
        <div className="text-xs text-[#39D98A] font-mono mb-2">
          {project.category}
        </div>

        {/* Project Name */}
        <h2 id="project-dialog-title" className="text-xl sm:text-2xl font-bold font-mono text-[#F1F5F9] pr-8 flex items-center gap-2">
          <Github size={20} className="text-[#39D98A]" />
          <span>{project.title}</span>
        </h2>

        {/* Overview */}
        <p className="mt-3 text-sm sm:text-base text-[#A1AAB5] leading-relaxed">
          {project.overview || project.short}
        </p>

        {/* Why I Built It */}
        {project.whyBuilt && (
          <div className="mt-5 p-4 rounded-lg bg-[#10151C] border border-[#26313D]">
            <h3 className="text-xs font-semibold text-[#F1F5F9] uppercase tracking-wider mb-1.5">
              Why I Built This:
            </h3>
            <p className="text-xs sm:text-sm text-[#A1AAB5] leading-relaxed">
              {project.whyBuilt}
            </p>
          </div>
        )}

        {/* What It Does / Key Features */}
        {project.features && project.features.length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-semibold text-[#F1F5F9] uppercase tracking-wider mb-2.5">
              Key Features:
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#A1AAB5]">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#39D98A] mt-0.5">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technologies Used */}
        <div className="mt-5">
          <h3 className="text-xs font-semibold text-[#6B7785] uppercase tracking-wider mb-2">
            Technologies:
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span key={tech} className="clean-tag text-xs">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="mt-7 pt-5 border-t border-[#26313D] flex flex-wrap gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md bg-[#39D98A] text-black font-semibold text-xs sm:text-sm inline-flex items-center gap-2 hover:bg-[#39D98A]/90 transition"
            >
              <Github size={15} />
              <span>View on GitHub</span>
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md bg-[#10151C] text-white border border-[#26313D] font-medium text-xs sm:text-sm inline-flex items-center gap-2 hover:border-[#384858] transition"
            >
              <ExternalLink size={15} className="text-[#39D98A]" />
              <span>Live Website</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

ProjectModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    short: PropTypes.string.isRequired,
    overview: PropTypes.string,
    whyBuilt: PropTypes.string,
    features: PropTypes.arrayOf(PropTypes.string),
    techStack: PropTypes.arrayOf(PropTypes.string).isRequired,
    github: PropTypes.string,
    live: PropTypes.string,
  }),
}
