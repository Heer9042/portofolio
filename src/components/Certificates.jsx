import { useState, useMemo } from 'react'
import { CERTIFICATES, CERTIFICATE_CATEGORIES } from '../data/certificates'
import { CheckCircle, ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import CertificateModal from './CertificateModal'
import ScrollReveal from './ScrollReveal'

const ITEMS_PER_PAGE = 6

const MONTH_INDEX = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
}

function getCertSortValue(dateStr) {
  if (!dateStr) return 0
  const [month, year] = dateStr.trim().split(/\s+/)
  const m = MONTH_INDEX[month?.slice(0, 3).toLowerCase()] ?? 0
  const y = parseInt(year, 10) || 0
  return y * 12 + m
}

export default function Certificates() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return CERTIFICATES.filter((cert) => {
      const matchCat = filter === 'All' || cert.category === filter
      const matchSearch =
        query === '' ||
        cert.title.toLowerCase().includes(query) ||
        cert.issuer.toLowerCase().includes(query) ||
        (cert.credentialId && cert.credentialId.toLowerCase().includes(query))
      return matchCat && matchSearch
    }).sort((a, b) => getCertSortValue(b.date) - getCertSortValue(a.date))
  }, [filter, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const safeCurrentPage = Math.min(currentPage, totalPages)
  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE
  const displayedCertificates = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  function handleFilterChange(cat) {
    setFilter(cat)
    setCurrentPage(1)
  }

  function handleSearchChange(e) {
    setSearch(e.target.value)
    setCurrentPage(1)
  }

  function goToPage(page) {
    setCurrentPage(page)
    const el = document.getElementById('certificates')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="certificates" className="py-20 bg-[#10151C] border-t border-[#26313D]" aria-label="My Certificates">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F1F5F9]">
                My Certificates
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#A1AAB5]">
                Real certificates and course completions I have earned in cybersecurity, networking, and programming.
              </p>
            </div>

            {/* Simple Search */}
            <div className="w-full sm:w-64">
              <label htmlFor="search-certs" className="sr-only">
                Search certificates
              </label>
              <input
                id="search-certs"
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search certificates..."
                className="w-full px-3.5 py-2 rounded-lg bg-[#151C25] border border-[#26313D] text-xs sm:text-sm text-[#F1F5F9] placeholder-[#6B7785] focus:outline-none focus:border-[#39D98A] transition"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filters */}
        <ScrollReveal delay={0.1}>
          <div className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-thin">
            {CERTIFICATE_CATEGORIES.map((cat) => {
              const isSelected = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleFilterChange(cat)}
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

        {/* Certificate Cards Grid (Showing 6 per page) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedCertificates.map((cert, idx) => (
            <ScrollReveal key={cert.id} delay={(idx % 3) * 0.08} className="h-full">
              <div
                className="relative clean-card p-4 flex flex-col justify-between group cursor-pointer h-full"
              >
                <div>
                  {/* Image Preview Thumbnail */}
                  <div className="relative h-44 rounded-md overflow-hidden bg-[#10151C] border border-[#26313D] mb-3.5">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-200"
                    />
                    {cert.verified && (
                      <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-[#151C25]/90 border border-[#26313D] text-[10px] text-[#39D98A] font-mono flex items-center gap-1">
                        <CheckCircle size={11} />
                        <span>Verified</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#6B7785] mb-1 font-mono">
                    <span>{cert.category}</span>
                    <span>{cert.date}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#F1F5F9] group-hover:text-[#39D98A] transition leading-snug mb-1">
                    {cert.title}
                  </h3>

                  <div className="text-xs text-[#A1AAB5] font-medium mb-2">
                    {cert.issuer}
                  </div>

                  <p className="text-xs text-[#6B7785] leading-relaxed line-clamp-2">
                    {cert.desc}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-4 pt-3 border-t border-[#26313D] flex items-center justify-between text-xs">
                  <span className="text-[#6B7785] font-mono text-[11px] truncate max-w-[180px]">
                    {cert.credentialId ? `ID: ${cert.credentialId}` : cert.type || 'Certificate'}
                  </span>

                  <button type="button" aria-label={`View details for ${cert.title}`} onClick={() => setActive(cert)} className="after:absolute after:inset-0 text-[#39D98A] group-hover:underline font-medium inline-flex items-center gap-1">
                    <Eye size={13} />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Empty Search State */}
        {filtered.length === 0 && (
          <div className="text-center py-12 clean-card">
            <p className="text-sm text-[#A1AAB5]">No certificates found matching &quot;{search}&quot;</p>
            <button
              type="button"
              onClick={() => {
                setFilter('All')
                setSearch('')
                setCurrentPage(1)
              }}
              className="mt-2 text-xs text-[#39D98A] underline"
            >
              Reset search
            </button>
          </div>
        )}

        {/* Pagination Controls (Prev, 1, 2, 3..., Next) */}
        {totalPages > 1 && (
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#26313D]">
            <div className="text-xs text-[#6B7785] font-mono">
              Showing {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filtered.length)} of {filtered.length} certificates (Page {safeCurrentPage} of {totalPages})
            </div>

            <div className="flex items-center gap-1.5">
              {/* Prev Button */}
              <button
                type="button"
                onClick={() => goToPage(Math.max(safeCurrentPage - 1, 1))}
                disabled={safeCurrentPage === 1}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition border ${
                  safeCurrentPage === 1
                    ? 'opacity-40 cursor-not-allowed border-[#26313D] text-[#6B7785] bg-[#151C25]'
                    : 'border-[#26313D] text-[#A1AAB5] bg-[#151C25] hover:text-white hover:border-[#384858]'
                }`}
                aria-label="Previous page"
              >
                <ChevronLeft size={14} />
                <span>Prev</span>
              </button>

              {/* Numbered Page Buttons: 1, 2, 3... */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                const isActive = pageNum === safeCurrentPage
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => goToPage(pageNum)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition border ${
                      isActive
                        ? 'bg-[#39D98A] text-black border-[#39D98A] font-semibold shadow-sm'
                        : 'bg-[#151C25] text-[#A1AAB5] border-[#26313D] hover:text-white hover:border-[#384858]'
                    }`}
                    aria-label={`Page ${pageNum}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {pageNum}
                  </button>
                )
              })}

              {/* Next Button */}
              <button
                type="button"
                onClick={() => goToPage(Math.min(safeCurrentPage + 1, totalPages))}
                disabled={safeCurrentPage === totalPages}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition border ${
                  safeCurrentPage === totalPages
                    ? 'opacity-40 cursor-not-allowed border-[#26313D] text-[#6B7785] bg-[#151C25]'
                    : 'border-[#26313D] text-[#A1AAB5] bg-[#151C25] hover:text-white hover:border-[#384858]'
                }`}
                aria-label="Next page"
              >
                <span>Next</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Modal */}
        <CertificateModal open={!!active} onClose={() => setActive(null)} cert={active} />
      </div>
    </section>
  )
}
