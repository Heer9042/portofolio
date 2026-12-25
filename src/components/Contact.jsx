import { useState } from 'react'
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle, Clock, ShieldCheck } from 'lucide-react'
import emailjs from '@emailjs/browser'
import ScrollReveal from './ScrollReveal'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_USER_ID
const canSendDirectly = Boolean(serviceId && templateId && publicKey)

// Client-side Sanitization to prevent XSS / control character injection
function sanitizeInput(str) {
  if (typeof str !== 'string') return ''
  return str
    .replace(/[<>]/g, '') // remove HTML angle brackets
    .replace(/\0/g, '') // remove null bytes
    .trim()
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
const RATE_LIMIT_KEY = 'portfolio_contact_cooldown'
const COOLDOWN_SECONDS = 60

function isRateLimited() {
  try {
    const last = localStorage.getItem(RATE_LIMIT_KEY)
    if (!last) return false
    const diff = (Date.now() - parseInt(last, 10)) / 1000
    return diff < COOLDOWN_SECONDS
  } catch {
    return false
  }
}

function recordSubmission() {
  try {
    localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString())
  } catch {
    // Ignore localStorage storage failure
  }
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  // Honeypot field (hidden from real users, automated bots will fill this in)
  const [honeypot, setHoneypot] = useState('')

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  function validate() {
    const newErrors = {}
    const cleanName = sanitizeInput(form.name)
    const cleanEmail = form.email.trim()
    const cleanSubject = sanitizeInput(form.subject)
    const cleanMsg = sanitizeInput(form.message)

    if (!cleanName) {
      newErrors.name = 'Please enter your name.'
    } else if (cleanName.length < 2) {
      newErrors.name = 'Name must be at least 2 characters.'
    } else if (cleanName.length > 60) {
      newErrors.name = 'Name cannot exceed 60 characters.'
    }

    if (!cleanEmail) {
      newErrors.email = 'Please enter your email.'
    } else if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 100) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!cleanSubject) {
      newErrors.subject = 'Please enter a subject.'
    } else if (cleanSubject.length < 3) {
      newErrors.subject = 'Subject must be at least 3 characters.'
    } else if (cleanSubject.length > 120) {
      newErrors.subject = 'Subject cannot exceed 120 characters.'
    }

    if (!cleanMsg) {
      newErrors.message = 'Please enter your message.'
    } else if (cleanMsg.length < 15) {
      newErrors.message = 'Please write at least 15 characters.'
    } else if (cleanMsg.length > 1500) {
      newErrors.message = 'Message cannot exceed 1500 characters.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleChange(e) {
    setStatus(null)
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (loading) return
    setStatus(null)

    // 1. Honeypot Bot Trap: silently ignore if bot fills hidden field
    if (honeypot && honeypot.trim() !== '') {
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
      return
    }

    // 2. Validate sanitized inputs
    if (!validate()) return

    // 3. Client-side Spam Rate Limiting (60s cooldown)
    if (isRateLimited()) {
      setStatus('rate_limited')
      return
    }

    // Sanitize before transmission
    const sanitizedPayload = {
      name: sanitizeInput(form.name),
      email: form.email.trim(),
      subject: sanitizeInput(form.subject),
      message: sanitizeInput(form.message),
    }

    // If EmailJS keys are not provided, fall back safely to standard direct mailto link
    if (!canSendDirectly) {
      const mailto = `mailto:heerpatel904242@gmail.com?subject=${encodeURIComponent(
        sanitizedPayload.subject
      )}&body=${encodeURIComponent(
        `From: ${sanitizedPayload.name} (${sanitizedPayload.email})\n\nMessage:\n${sanitizedPayload.message}`
      )}`
      window.location.href = mailto
      setStatus('draft')
      return
    }

    setLoading(true)
    try {
      await emailjs.send(serviceId, templateId, sanitizedPayload, { publicKey })
      setStatus('success')
      recordSubmission()
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-[#10151C] border-t border-[#26313D]" aria-label="Get in Touch">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#151C25] border border-[#26313D] text-[11px] font-mono text-[#39D98A] uppercase tracking-wider mb-2.5">
            <ShieldCheck size={12} />
            <span>Contact</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F1F5F9]">
            Get in Touch
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#A1AAB5]">
            I am open to cybersecurity roles, IT systems internships, and web development opportunities. Feel free to send a message.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Methods */}
          <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-4">
            <div className="clean-card p-6">
              <h3 className="text-base font-bold text-[#F1F5F9] mb-2">Direct Contact</h3>
              <p className="text-xs sm:text-sm text-[#A1AAB5] leading-relaxed mb-6">
                You can reach me directly through email, LinkedIn, or GitHub. I usually respond within 24 hours.
              </p>

              <div className="space-y-3">
                <a
                  href="mailto:heerpatel904242@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#10151C] border border-[#26313D] hover:border-[#39D98A] transition group"
                >
                  <div className="p-2 rounded bg-[#151C25] text-[#39D98A]">
                    <Mail size={16} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#6B7785]">Email</div>
                    <div className="text-sm font-medium text-[#F1F5F9] truncate">heerpatel904242@gmail.com</div>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/heerpatel9042"
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#10151C] border border-[#26313D] hover:border-[#39D98A] transition group"
                >
                  <div className="p-2 rounded bg-[#151C25] text-[#38BDF8]">
                    <Linkedin size={16} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#6B7785]">LinkedIn</div>
                    <div className="text-sm font-medium text-[#F1F5F9] truncate">linkedin.com/in/heerpatel9042</div>
                  </div>
                </a>

                <a
                  href="https://github.com/Heer9042"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#10151C] border border-[#26313D] hover:border-[#39D98A] transition group"
                >
                  <div className="p-2 rounded bg-[#151C25] text-[#F1F5F9]">
                    <Github size={16} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#6B7785]">GitHub</div>
                    <div className="text-sm font-medium text-[#F1F5F9] truncate">github.com/Heer9042</div>
                  </div>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Secure Contact Form */}
          <ScrollReveal delay={0.15} className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="clean-card p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#F1F5F9]">Send a Message</h3>
                  <p className="text-xs text-[#A1AAB5] mt-0.5">
                    {canSendDirectly ? 'Send a message directly from this form.' : 'This form opens a draft in your email app.'}
                  </p>
                </div>
              </div>

              {/* Honeypot field (hidden from real users, automated spam bots fill it) */}
              <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                <label htmlFor="website_hp">Leave this field blank</label>
                <input
                  id="website_hp"
                  type="text"
                  name="website_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {status === 'draft' && (
                <p role="status" className="text-sm text-[#A1AAB5]">
                  Send the draft in your email app. If it did not open, email heerpatel904242@gmail.com directly.
                </p>
              )}

              {status === 'success' && (
                <div role="status" className="p-3.5 rounded-lg bg-[#39D98A]/10 border border-[#39D98A]/30 text-[#39D98A] text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>Thanks for your message! I will get back to you soon.</span>
                </div>
              )}

              {status === 'rate_limited' && (
                <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm flex items-center gap-2">
                  <Clock size={16} className="shrink-0" />
                  <span>Rate limit active: Please wait 60 seconds before sending another message.</span>
                </div>
              )}

              {status === 'error' && (
                <div role="alert" className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex items-start gap-2">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <div>
                    <span>Could not send automatically. Please email me directly at: </span>
                    <a href="mailto:heerpatel904242@gmail.com" className="underline text-white font-medium">
                      heerpatel904242@gmail.com
                    </a>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs text-[#A1AAB5] mb-1 font-medium">
                    Your Name <span className="text-[#39D98A]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    maxLength={60}
                    value={form.name}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    disabled={loading}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full px-3.5 py-2 rounded-md bg-[#10151C] border text-xs sm:text-sm text-[#F1F5F9] placeholder-[#6B7785] focus:outline-none transition ${
                      errors.name ? 'border-rose-500' : 'border-[#26313D] focus:border-[#39D98A]'
                    }`}
                  />
                  {errors.name && <p id="name-error" className="text-rose-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs text-[#A1AAB5] mb-1 font-medium">
                    Your Email <span className="text-[#39D98A]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    maxLength={100}
                    value={form.email}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    disabled={loading}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className={`w-full px-3.5 py-2 rounded-md bg-[#10151C] border text-xs sm:text-sm text-[#F1F5F9] placeholder-[#6B7785] focus:outline-none transition ${
                      errors.email ? 'border-rose-500' : 'border-[#26313D] focus:border-[#39D98A]'
                    }`}
                  />
                  {errors.email && <p id="email-error" className="text-rose-400 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs text-[#A1AAB5] mb-1 font-medium">
                  Subject <span className="text-[#39D98A]">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  maxLength={120}
                  value={form.subject}
                  required
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  disabled={loading}
                  onChange={handleChange}
                  placeholder="e.g. Project inquiry or cybersecurity opportunity"
                  className={`w-full px-3.5 py-2 rounded-md bg-[#10151C] border text-xs sm:text-sm text-[#F1F5F9] placeholder-[#6B7785] focus:outline-none transition ${
                    errors.subject ? 'border-rose-500' : 'border-[#26313D] focus:border-[#39D98A]'
                  }`}
                />
                {errors.subject && <p id="subject-error" className="text-rose-400 text-xs mt-1">{errors.subject}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="message" className="block text-xs text-[#A1AAB5] font-medium">
                    Message <span className="text-[#39D98A]">*</span> (Min. 15 characters)
                  </label>
                  <span className="text-[11px] font-mono text-[#6B7785]">
                    {form.message.length}/1500
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={1500}
                  value={form.message}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  disabled={loading}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  className={`w-full px-3.5 py-2 rounded-md bg-[#10151C] border text-xs sm:text-sm text-[#F1F5F9] placeholder-[#6B7785] focus:outline-none transition resize-y ${
                    errors.message ? 'border-rose-500' : 'border-[#26313D] focus:border-[#39D98A]'
                  }`}
                />
                {errors.message && <p id="message-error" className="text-rose-400 text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 rounded-md bg-[#39D98A] text-black font-semibold text-xs sm:text-sm inline-flex items-center gap-2 hover:bg-[#39D98A]/90 transition disabled:opacity-50"
              >
                <Send size={14} />
                <span>{loading ? 'Sending...' : canSendDirectly ? 'Send Message' : 'Open Email Draft'}</span>
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
