import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { X, ExternalLink, Maximize2, Download, CheckCircle, ShieldCheck } from 'lucide-react'

export default function CertificateModal({ open, onClose, cert }) {
  const [isZoomed, setIsZoomed] = useState(false)
  const [downloading, setDownloading] = useState(false)

  // Reset zoom whenever certificate or open state changes
  useEffect(() => {
    setIsZoomed(false)
    setDownloading(false)
  }, [cert, open])

  // Support ESC key to close zoom overlay or modal dialog
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false)
        } else if (open) {
          onClose()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isZoomed, open, onClose])

  // Silent Blob Download - NEVER navigates or exposes localhost asset URLs
  const handleDownload = async (e) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    if (!cert?.image || downloading) return

    setDownloading(true)
    try {
      const response = await fetch(cert.image)
      const blob = await response.blob()
      const blobUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.style.display = 'none'
      link.href = blobUrl
      const cleanName = cert.title.replace(/[^a-zA-Z0-9_-]/g, '_')
      link.download = `${cleanName}.jpg`
      document.body.appendChild(link)
      link.click()
      window.URL.revokeObjectURL(blobUrl)
      document.body.removeChild(link)
    } catch {
      // Fallback to direct anchor if fetch fails
      const link = document.createElement('a')
      link.href = cert.image
      link.download = `${cert.title}.jpg`
      link.click()
    } finally {
      setDownloading(false)
    }
  }

  if (!open || !cert) return null

  return (
    <>
      {/* Main Certificate Modal Dialog */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
        />

        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-dialog-title"
          className="relative z-10 w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-xl bg-[#151C25] border border-[#26313D] shadow-2xl p-5 sm:p-6"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 p-2 rounded-md bg-[#10151C] border border-[#26313D] text-[#A1AAB5] hover:text-white transition cursor-pointer"
          >
            <X size={16} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Certificate Image Thumbnail with Interactive In-App Full View */}
            <div className="relative group rounded-lg overflow-hidden border border-[#26313D] bg-[#10151C] flex items-center justify-center">
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-auto max-h-[55vh] object-contain cursor-pointer transition-transform duration-200 group-hover:scale-102"
                onClick={() => setIsZoomed(true)}
              />
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-semibold cursor-pointer"
              >
                <Maximize2 size={16} className="text-[#39D98A]" />
                <span>Click for Full View</span>
              </button>
            </div>

            {/* Details */}
            <div>
              <div className="flex items-center gap-2 text-xs text-[#39D98A] font-mono mb-1">
                <span>{cert.category} • {cert.type || 'Certificate'}</span>
                {cert.verified && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#39D98A] bg-[#39D98A]/10 px-2 py-0.5 rounded-full border border-[#39D98A]/30 font-sans">
                    <CheckCircle size={10} /> Verified
                  </span>
                )}
              </div>

              <h2 id="cert-dialog-title" className="text-xl sm:text-2xl font-bold font-heading text-[#F1F5F9] mb-1">
                {cert.title}
              </h2>

              <div className="text-sm text-[#A1AAB5] mb-4">
                Issued by <span className="text-white font-medium">{cert.issuer}</span> ({cert.date})
              </div>

              <p className="text-xs sm:text-sm text-[#A1AAB5] leading-relaxed mb-4">
                {cert.desc}
              </p>

              {cert.credentialId && (
                <div className="p-3 rounded-lg bg-[#10151C] border border-[#26313D] text-xs font-mono text-[#A1AAB5] mb-5 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[#6B7785]">Credential ID: </span>
                    <span className="text-[#F1F5F9] select-all font-semibold">{cert.credentialId}</span>
                  </div>
                  <ShieldCheck size={16} className="text-[#39D98A] shrink-0" />
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 items-center">
                {/* Official Verification Button */}
                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-md bg-[#39D98A] text-black font-semibold text-xs sm:text-sm inline-flex items-center gap-2 hover:bg-[#34c77e] transition shadow-[0_0_15px_rgba(57,217,138,0.2)]"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <div className="px-3.5 py-2 rounded-md bg-[#10151C] text-[#8E9CAE] border border-[#26313D] text-xs font-mono inline-flex items-center gap-1.5">
                    <CheckCircle size={13} className="text-[#39D98A]" />
                    <span>Verified Record</span>
                  </div>
                )}

                {/* In-App Full View Lightbox Trigger */}
                <button
                  type="button"
                  onClick={() => setIsZoomed(true)}
                  className="px-3.5 py-2 rounded-md bg-[#10151C] text-white border border-[#26313D] font-medium text-xs sm:text-sm inline-flex items-center gap-2 hover:border-[#39D98A]/50 transition cursor-pointer"
                >
                  <Maximize2 size={14} className="text-[#39D98A]" />
                  <span>Full View</span>
                </button>

                {/* Direct Blob Download Button */}
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloading}
                  className="px-3.5 py-2 rounded-md bg-[#10151C] text-[#A1AAB5] border border-[#26313D] text-xs sm:text-sm hover:text-white hover:border-[#384858] transition inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  title="Download Certificate File"
                >
                  <Download size={14} className={downloading ? 'animate-bounce' : ''} />
                  <span>{downloading ? 'Downloading...' : 'Download'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 rounded-md bg-transparent text-[#A1AAB5] border border-[#26313D] text-xs sm:text-sm hover:text-white transition ml-auto cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* In-App Fullscreen Lightbox Overlay (High z-index: z-[100]) */}
      {isZoomed && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6 animate-fade-in">
          {/* Top Bar inside Fullscreen */}
          <div className="w-full max-w-5xl flex items-center justify-between text-xs sm:text-sm text-[#A1AAB5] mb-2 px-1">
            <span className="font-semibold text-white truncate max-w-[70%]">{cert.title}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="p-1.5 rounded-md bg-[#151C25] border border-[#26313D] text-[#A1AAB5] hover:text-white transition inline-flex items-center gap-1 cursor-pointer"
                title="Save certificate file"
              >
                <Download size={14} />
                <span className="hidden sm:inline text-xs">{downloading ? 'Saving...' : 'Save'}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="p-1.5 rounded-md bg-[#151C25] border border-[#26313D] text-[#A1AAB5] hover:text-white transition inline-flex items-center gap-1 cursor-pointer"
                aria-label="Close fullscreen view"
              >
                <X size={15} />
                <span className="hidden sm:inline text-xs">Close</span>
              </button>
            </div>
          </div>

          {/* Fullscreen Image Container */}
          <div
            className="relative max-w-5xl max-h-[85vh] rounded-lg overflow-hidden border border-[#26313D] bg-[#10151C] shadow-2xl flex items-center justify-center cursor-zoom-out"
            onClick={() => setIsZoomed(false)}
          >
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-auto max-h-[85vh] object-contain select-none"
            />
          </div>
        </div>
      )}
    </>
  )
}

CertificateModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  cert: PropTypes.shape({
    id: PropTypes.string,
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    issuer: PropTypes.string.isRequired,
    date: PropTypes.string,
    desc: PropTypes.string.isRequired,
    verified: PropTypes.bool,
    credentialId: PropTypes.string,
    link: PropTypes.string,
    type: PropTypes.string,
    category: PropTypes.string,
  }),
}
