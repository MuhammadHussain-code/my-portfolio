import { motion } from 'framer-motion'
import Link from 'next/link'

const ErrorNoHomePage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="section-container py-32 text-center"
    >
      {/* Error icon */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="inline-flex items-center justify-center w-20 h-20 mb-8 rounded-2xl bg-gradient-to-br from-warm-500/20 to-warm-600/20 border border-warm-500/30"
      >
        <svg className="w-10 h-10 text-warm-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </motion.div>

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4">
        Missing Home Page
      </h1>

      {/* Description */}
      <p className="text-dark-400 max-w-md mx-auto mb-8 leading-relaxed">
        There is no page with a "home" slug. Please create a page in the editor with a slug "home" that will be your home page.
      </p>

      {/* Action button */}
      <Link href="/admin">
        <a className="btn-primary inline-flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Open Editor
        </a>
      </Link>
    </motion.div>
  )
}

export default ErrorNoHomePage
