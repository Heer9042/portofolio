import React from 'react'
import PropTypes from 'prop-types'
import { AlertTriangle, RefreshCw } from 'lucide-react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    // In production, suppress verbose stack trace exposure to prevent internal info leakage
    if (import.meta.env.DEV) {
      console.error('Unhandled UI exception in ErrorBoundary:', error, errorInfo)
    }
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0F14] text-[#F1F5F9] flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-xl bg-[#151C25] border border-[#26313D] text-center shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={24} />
            </div>
            <h1 className="text-xl font-bold font-heading text-[#F1F5F9] mb-2">
              Something went wrong
            </h1>
            <p className="text-xs sm:text-sm text-[#A1AAB5] leading-relaxed mb-6">
              An unexpected display issue occurred. You can reload the page to restore your session.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-4 py-2 rounded-lg bg-[#39D98A] text-black font-semibold text-xs sm:text-sm inline-flex items-center gap-2 hover:bg-[#39D98A]/90 transition cursor-pointer"
            >
              <RefreshCw size={14} />
              <span>Reload Application</span>
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
}
