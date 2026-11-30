import { m } from 'framer-motion'
import PropTypes from 'prop-types'

export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.5,
  y = 20,
  className = '',
}) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </m.div>
  )
}

ScrollReveal.propTypes = {
  children: PropTypes.node.isRequired,
  delay: PropTypes.number,
  duration: PropTypes.number,
  y: PropTypes.number,
  className: PropTypes.string,
}
