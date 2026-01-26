import { GetStaticPaths, GetStaticProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { fetchPages, fetchTags, types } from 'react-bricks/frontend'
import PostListItem from '../../../components/PostListItem'
import ErrorNoPage from '../../../components/errorNoPage'
import Layout from '../../../components/layout'
import config from '../../../react-bricks/config'
import { cn } from '../../../lib/utils'

interface PageProps {
  pagesByTag: types.Page[]
  popularPosts: types.Page[]
  error: string
  filterTag: string
  allTags: string[]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}

const Page: React.FC<PageProps> = ({ filterTag, pagesByTag, popularPosts, allTags, error }) => {
  return (
    <Layout>
      <Head>
        <title>{filterTag}</title>
        <meta name="description" content={filterTag} />
      </Head>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-purple-500/10 via-transparent to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="section-container text-center"
        >
          <Link href="/blog">
            <a className="inline-flex items-center gap-2 text-dark-400 hover:text-white transition-colors mb-6 text-sm">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to blog
            </a>
          </Link>
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-purple-400 bg-purple-500/10 rounded-full border border-purple-500/20">
            Tag
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6 capitalize">
            {filterTag}
          </h1>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="section-container pb-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Main content - Posts */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-[2] space-y-6"
          >
            <motion.div variants={itemVariants} className="mb-8">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-widest flex items-center gap-3">
                <span className="w-8 h-px bg-purple-400/50" />
                {filterTag}
              </h2>
            </motion.div>
            
            <div className="space-y-6">
              {pagesByTag?.map((post, index) => (
                <PostListItem
                  key={post.id}
                  title={post.name}
                  href={post.slug}
                  content={post.meta.description}
                  index={index}
                />
              ))}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.aside 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="flex-1 space-y-12"
          >
            {/* Tags */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-widest mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-purple-400/50" />
                Tags
              </h2>
              <div className="flex flex-wrap gap-2">
                {allTags
                  ?.filter((tag) => tag !== 'popular')
                  .map((tag) => (
                    <Link href={tag === filterTag ? '/blog' : `/blog/tag/${tag}`} key={tag}>
                      <a
                        className={cn(
                          'tag transition-all duration-200',
                          tag === filterTag
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'tag-secondary'
                        )}
                      >
                        {tag}
                        {tag === filterTag && (
                          <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                      </a>
                    </Link>
                  ))}
              </div>
            </div>

            {/* Most Popular */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-widest mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-purple-400/50" />
                Most Popular
              </h2>
              <ul className="space-y-4">
                {popularPosts?.map((post, index) => (
                  <li key={post.id}>
                    <Link href={`/blog/post/${post.slug}`}>
                      <a className="group flex items-start gap-3 text-dark-300 hover:text-white transition-colors duration-200">
                        <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-dark-800 flex items-center justify-center text-xs font-medium text-dark-500 group-hover:bg-purple-500/20 group-hover:text-purple-400 transition-colors">
                          {index + 1}
                        </span>
                        <span className="font-medium text-sm leading-relaxed">
                          {post.name}
                        </span>
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </section>

      {error === 'NOKEYS' && <ErrorNoPage />}
    </Layout>
  )
}

export const getStaticProps: GetStaticProps = async (context) => {
  if (!config.apiKey) {
    return { props: { error: 'NOKEYS' } }
  }
  const { tag } = context.params
  try {
    const { items: tags } = await fetchTags(process.env.API_KEY)
    tags.sort()

    const pagesByTag = await fetchPages(config.apiKey, {
      tag: tag.toString(),
      type: 'blog',
      pageSize: 1000,
      sort: '-publishedAt',
    })
    const popularPosts = await fetchPages(config.apiKey, {
      type: 'blog',
      tag: 'popular',
      sort: '-publishedAt',
    })
    return { props: { pagesByTag, filterTag: tag, popularPosts, allTags: tags } }
  } catch {
    return { props: {} }
  }
}

export const getStaticPaths: GetStaticPaths = async (context) => {
  if (!config.apiKey) {
    return { paths: [], fallback: false }
  }

  const { items: tags } = await fetchTags(process.env.API_KEY)

  const paths = tags.map((tag) => `/blog/tag/${tag}`)

  return { paths, fallback: false }
}

export default Page
