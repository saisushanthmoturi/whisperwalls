import React from 'react'

const Footer = () => {
  return (
    <footer className="relative isolate overflow-hidden footer-sky">
      <div aria-hidden className="absolute inset-0 footer-grid" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-xl bg-rose-500 flex items-center justify-center shadow-sm">
              <div className="size-4 rounded-full bg-white/95" />
            </div>
            <span className="text-sm sm:text-base font-semibold text-rose-700">Whisper Walls</span>
          </div>

          <nav className="text-sm text-gray-800/80 flex items-center gap-6">
            <a href="#features" className="hover:text-gray-900">Features</a>
            <a href="#download" className="hover:text-gray-900">Download</a>
            <a href="#privacy" className="hover:text-gray-900">Privacy</a>
            <a href="#contact" className="hover:text-gray-900">Contact</a>
          </nav>
        </div>

        <div className="mt-6 pt-6 border-t border-white/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-700">
          <p>© {new Date().getFullYear()} Whisper Walls. All rights reserved.</p>
          <p className="text-gray-600">Made with care for quiet connections.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
