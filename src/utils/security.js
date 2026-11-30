/**
 * Application Security Utilities
 * Provides URL sanitization, input cleaning, and protocol validation
 * following OWASP Top 10 guidelines.
 */

// Allow only safe web and email protocols; block javascript:, data:, vbscript:, etc.
const SAFE_URL_PATTERN = /^(https?:\/\/|mailto:)/i

/**
 * Validates and sanitizes a URL before rendering it in an href attribute.
 * Returns '#' if the URL uses an unsafe protocol or is malformed.
 */
export function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') return '#'
  const trimmed = url.trim()
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) {
    return trimmed
  }
  if (SAFE_URL_PATTERN.test(trimmed)) {
    return trimmed
  }
  return '#'
}

/**
 * Strips dangerous HTML angle brackets and null bytes from user-supplied strings.
 */
export function sanitizeText(str) {
  if (typeof str !== 'string') return ''
  return str
    .replace(/[<>]/g, '')
    .replace(/\0/g, '')
    .trim()
}
