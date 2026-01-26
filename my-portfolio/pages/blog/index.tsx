import { GetStaticProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { fetchPages, fetchTags, types } from 'react-bricks/frontend'
import PostListItem from '../../components/PostListItem'
import ErrorNoKeys from '../../components/errorNoKeys'
import Layout from '../../components/layout'
import config from '../../react-bricks/config'

interface HomeProps {
  error: string
  tags: string[]
  posts: types.Page[]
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

const BlogList: React.FC<HomeProps> = ({ tags, posts, error }) => {
  return (
    <Layout>
      <Head>
        <title>Post List</title>
        <meta name="description" content="React Bricks blog starter" />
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
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-purple-400 bg-purple-500/10 rounded-full border border-purple-500/20">
            Our Blog
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6">
            Blog
          </h1>
          <p className="text-lg text-dark-400 max-w-2xl mx-auto">
            Insights, tutorials, and updates from our team
          </p>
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
                Recently published
              </h2>
            </motion.div>
            
            <div className="space-y-6">
              {posts?.map((post, index) => (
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
                {tags
                  ?.filter((tag) => tag !== 'popular')
                  .map((tag) => (
                    <Link href={`/blog/tag/${tag}`} key={tag}>
                      <a className="tag tag-secondary">
                        {tag}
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
                {posts
                  ?.filter((post) => post.tags.find((tag) => tag === 'popular'))
                  .map((post, index) => (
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

      {error === 'NOKEYS' && <ErrorNoKeys />}
    </Layout>
  )
}

export const getStaticProps: GetStaticProps = async (context) => {
  if (!config.apiKey) {
    return { props: { error: 'NOKEYS' } }
  }
  try {
    const { items: tags } = await fetchTags(process.env.API_KEY)
    tags.sort()

    const posts = await fetchPages(process.env.API_KEY, {
      type: 'blog',
      pageSize: 1000,
      sort: '-publishedAt',
    })

    return { props: { posts, tags } }
  } catch {
    return { props: {} }
  }
}

export default BlogList
