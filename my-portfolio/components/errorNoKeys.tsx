import { motion } from 'framer-motion'

const ErrorNoKeys = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="section-container py-32"
    >
      <div className="max-w-2xl mx-auto">
        {/* Error card */}
        <div className="glass-card rounded-2xl p-8 sm:p-10 border border-warm-500/20">
          {/* Header */}
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-warm-500/20 to-warm-600/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-warm-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
                Missing App Credentials
              </h1>
              <p className="text-dark-400">
                Your API keys are not configured properly.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="divider-gradient my-6" />

          {/* Instructions */}
          <div className="space-y-4">
            <p className="text-dark-300">
              <code className="px-2 py-1 text-sm bg-dark-800 border border-dark-700 rounded-lg text-purple-300 font-mono">
                NEXT_PUBLIC_APP_ID
              </code>{' '}
              and{' '}
              <code className="px-2 py-1 text-sm bg-dark-800 border border-dark-700 rounded-lg text-purple-300 font-mono">
                API_KEY
              </code>{' '}
              are not configured in your{' '}
              <code className="px-2 py-1 text-sm bg-dark-800 border border-dark-700 rounded-lg text-accent-300 font-mono">
                .env.local
              </code>{' '}
              file.
            </p>

            <p className="text-dark-400 text-sm">
              Please create a <code className="text-accent-300 font-mono">.env.local</code> file with:
            </p>

            {/* Code block */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-accent-500/10 rounded-xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <pre className="relative bg-dark-900/80 border border-dark-700/50 rounded-xl p-4 overflow-x-auto">
                <code className="text-sm font-mono">
                  <span className="text-purple-400">NEXT_PUBLIC_APP_ID</span>
                  <span className="text-dark-500">=</span>
                  <span className="text-accent-300">...</span>
                  {'\n'}
                  <span className="text-purple-400">API_KEY</span>
                  <span className="text-dark-500">=</span>
                  <span className="text-accent-300">...</span>
                </code>
              </pre>
            </div>

            {/* Help link */}
            <p className="text-dark-500 text-sm pt-2">
              Need help? Visit{' '}
              <a 
                href="https://docs.reactbricks.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 underline underline-offset-4 decoration-purple-400/30 hover:decoration-purple-300 transition-colors"
              >
                React Bricks documentation
              </a>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ErrorNoKeys
