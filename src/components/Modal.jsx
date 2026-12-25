import { useLayoutEffect, useRef } from 'react'
import PropTypes from 'prop-types'

export default function Modal({ children, labelledBy, onClose }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    const overflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = overflow
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none bg-transparent text-inherit p-0 backdrop:bg-transparent"
    >
      <div className="relative flex h-full items-center justify-center p-3 sm:p-5">
        {children}
      </div>
    </dialog>
  )
}

Modal.propTypes = {
  children: PropTypes.node.isRequired,
  labelledBy: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
}
