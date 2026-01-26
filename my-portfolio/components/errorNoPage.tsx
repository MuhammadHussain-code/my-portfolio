import { motion } from 'framer-motion'
import Link from 'next/link'

const ErrorNoPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="section-container py-32 text-center"
    >
      {/* 404 Display */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="relative inline-block mb-8"
      >
        <span className="text-8xl sm:text-9xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-dark-700 to-dark-800">
          404
        </span>
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-accent-500/20 blur-3xl -z-10" />
      </motion.div>

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4">
        Page Not Found
      </h1>

      {/* Description */}
      <p className="text-dark-400 max-w-md mx-auto mb-8 leading-relaxed">
        React Bricks cannot find a page for the specified slug. It may have been moved, deleted, or never existed.
      </p>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/">
          <a className="btn-primary inline-flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Go Home
          </a>
        </Link>
        <Link href="/admin">
          <a className="btn-secondary inline-flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Open Editor
          </a>
        </Link>
      </div>
    </motion.div>
  )
}

export default ErrorNoPage
