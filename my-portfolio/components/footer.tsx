import Link from 'next/link'
import { motion } from 'framer-motion'

const footerLinks = {
  main: [
    { label: 'Home', href: '/' },
    { label: 'About us', href: '/about-us' },
    { label: 'Blog', href: '/blog' },
  ],
  social: [
    { label: 'Twitter', href: '#', icon: 'twitter' },
    { label: 'GitHub', href: '#', icon: 'github' },
    { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  ],
}

const SocialIcon = ({ icon }: { icon: string }) => {
  const icons: Record<string, JSX.Element> = {
    twitter: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    github: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
      </svg>
    ),
    linkedin: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  }
  return icons[icon] || null
}

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-10 mt-auto">
      {/* Top gradient border */}
      <div className="divider-gradient" />
      
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand section */}
          <div className="space-y-4">
            <Link href="/">
              <a className="group inline-flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-accent-500 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <span className="text-white font-bold text-lg">P</span>
                  </div>
                </div>
                <span className="font-display font-bold text-lg text-dark-100">
                  Portfolio
                </span>
              </a>
            </Link>
            <p className="text-dark-400 text-sm max-w-xs leading-relaxed">
              Next.js website starter
            </p>
          </div>

          {/* Navigation links */}
          <div>
            <h3 className="text-sm font-semibold text-dark-200 uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              {footerLinks.main.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-dark-400 hover:text-white transition-colors duration-200 text-sm">
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h3 className="text-sm font-semibold text-dark-200 uppercase tracking-wider mb-4">
              Connect
            </h3>
            <div className="flex gap-3">
              {footerLinks.social.map((link) => (
                <a
                  key={link.icon}
                  href={link.href}
                  className="w-10 h-10 rounded-xl bg-dark-800/50 border border-dark-700/50 flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-700/50 hover:border-dark-600/50 transition-all duration-200"
                  aria-label={link.label}
                >
                  <SocialIcon icon={link.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-dark-800/50">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-dark-500 text-sm">
              © {currentYear}{' '}
              <a 
                href="https://reactbricks.com" 
                className="text-dark-400 hover:text-purple-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                React Bricks
              </a>
              . All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-dark-500 hover:text-dark-300 text-sm transition-colors">
                Privacy
              </a>
              <a href="#" className="text-dark-500 hover:text-dark-300 text-sm transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Background glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
    </footer>
  )
}

export default Footer
