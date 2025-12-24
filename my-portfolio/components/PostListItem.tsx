import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface PostListItemProps {
  title: string
  href: string
  content: string
  index?: number
}

const PostListItem: React.FC<PostListItemProps> = ({ title, href, content, index = 0 }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        ease: [0.4, 0, 0.2, 1],
        delay: index * 0.1 
      }}
    >
      <Link href={`/blog/post/${href}`}>
        <a className="group block relative p-6 sm:p-8 rounded-2xl transition-all duration-500 bg-dark-900/50 border border-dark-800/50 hover:border-purple-500/30 hover:bg-dark-800/50">
          {/* Gradient glow on hover */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 via-accent-500/0 to-purple-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
          
          {/* Content */}
          <div className="relative z-10">
            {/* Title */}
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-purple-300 transition-all duration-300">
              {title}
            </h3>
            
            {/* Description */}
            <p className="mt-4 text-dark-400 leading-relaxed line-clamp-2">
              {content}
            </p>
            
            {/* Read more link */}
            <div className="flex items-center gap-2 mt-6 text-purple-400 font-semibold text-sm group-hover:text-purple-300 transition-colors duration-300">
              <span>Read article</span>
              <svg 
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>

          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-purple-500/5 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </a>
      </Link>
    </motion.article>
  )
}

export default PostListItem
