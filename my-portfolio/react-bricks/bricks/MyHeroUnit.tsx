import React from 'react'
import { Text, RichText, Image, types } from 'react-bricks/frontend'
import { motion } from 'framer-motion'

//=============================
// Local Types
//=============================
type Padding = 'big' | 'small'

interface HeroUnitProps {
  padding: Padding
  title: string
  text: string
}

//=============================
// Animation Variants
//=============================
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}

const iconVariants = {
  hidden: { opacity: 0, scale: 0.5, rotate: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}

//=============================
// Component to be rendered
//=============================
const MyHeroUnit: types.Brick<HeroUnitProps> = ({ padding }) => {
  return (
    <section 
      className={`relative overflow-hidden ${padding === 'big' ? 'py-32 sm:py-40' : 'py-20 sm:py-28'}`}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        {/* Radial gradient spotlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-purple-500/10 via-transparent to-transparent" />
        
        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-1/4 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 left-1/4 w-40 h-40 bg-accent-500/20 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="section-container max-w-4xl text-center"
      >
        {/* Icon with glow effect */}
        <motion.div variants={iconVariants} className="relative inline-block mb-8">
          <div className="relative z-10">
            <Image
              propName="icon"
              alt="Icon"
              maxWidth={100}
              aspectRatio={1}
              imageClassName="w-24 h-24 mx-auto rounded-2xl shadow-glow object-contain"
            />
          </div>
          {/* Glow behind icon */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-accent-500 blur-2xl opacity-30 rounded-full scale-150" />
        </motion.div>

        {/* Title with gradient text option */}
        <motion.div variants={itemVariants}>
          <Text
            renderBlock={(props) => (
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold leading-[1.1] mb-6 text-white dark:text-white">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-dark-300">
                  {props.children}
                </span>
              </h1>
            )}
            placeholder="Type a title..."
            propName="title"
          />
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants}>
          <RichText
            renderBlock={(props) => (
              <p className="text-lg sm:text-xl leading-relaxed text-dark-400 dark:text-dark-300 max-w-2xl mx-auto">
                {props.children}
              </p>
            )}
            placeholder="Type a text..."
            propName="text"
            allowedFeatures={[
              types.RichTextFeatures.Bold,
              types.RichTextFeatures.Italic,
              types.RichTextFeatures.Highlight,
              types.RichTextFeatures.Code,
              types.RichTextFeatures.Link,
            ]}
            renderBold={(props) => (
              <strong className="font-semibold text-white">{props.children}</strong>
            )}
            renderHighlight={(props) => (
              <span className="text-purple-400">{props.children}</span>
            )}
            renderCode={(props) => (
              <code className="text-sm py-1 px-2 bg-dark-800 border border-dark-700 rounded-lg font-mono text-purple-300">
                {props.children}
              </code>
            )}
            renderLink={(props) => (
              <a 
                href={props.href} 
                className="text-accent-400 hover:text-accent-300 underline underline-offset-4 decoration-accent-400/30 hover:decoration-accent-300 transition-colors"
              >
                {props.children}
              </a>
            )}
          />
        </motion.div>

        {/* Optional CTA buttons area */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
        >
          {/* Decorative gradient line */}
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-accent-500 to-purple-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

//=============================
// Brick Schema
//=============================
MyHeroUnit.schema = {
  name: 'my-hero-unit',
  label: 'Custom Hero Unit',
  getDefaultProps: () => ({
    padding: 'big',
    title: 'This is a custom Hero Unit',
    text: "We are a hi-tech web development company committed to deliver great products on time. We love to understand our customers' needs and exceed expectations.",
  }),
  sideEditProps: [
    {
      name: 'padding',
      label: 'Padding',
      type: types.SideEditPropType.Select,
      selectOptions: {
        display: types.OptionsDisplay.Select,
        options: [
          { value: 'big', label: 'Big Padding' },
          { value: 'small', label: 'Small Padding' },
        ],
      },
    },
  ],
}

export default MyHeroUnit
