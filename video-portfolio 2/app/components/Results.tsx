'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import stats from '../data/stats.json'

export default function Results() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="results" className="py-32 px-6" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-8" style={{ backgroundColor: 'var(--accent)' }} />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>Client Results</span>
            <div className="h-px w-8" style={{ backgroundColor: 'var(--accent)' }} />
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight" style={{ color: 'var(--text-primary)' }}>
            Numbers that<br /><em>prove the work</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ backgroundColor: 'var(--border)' }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="p-10 text-center"
              style={{ backgroundColor: 'var(--bg-secondary)' }}
            >
              <div
                className="font-display mb-3"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text-primary)', lineHeight: 1 }}
              >
                {stat.value}
              </div>
              <div className="text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                {stat.label}
              </div>
              <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                {stat.sublabel}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 overflow-hidden border-t border-b py-6"
          style={{ borderColor: 'var(--border)' }}
        >
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="flex whitespace-nowrap gap-16"
          >
            {[...Array(2)].map((_, ri) => (
              <span key={ri} className="flex gap-16">
                {['Brand Commercials', 'YouTube Growth', 'Reels & Shorts', 'Documentary Editing', 'Color Grading', 'Motion Graphics', 'Podcast Production', 'Corporate Films'].map(item => (
                  <span key={item} className="flex items-center gap-4 text-sm tracking-widest uppercase" style={{ color: 'var(--text-tertiary)' }}>
                    <span className="text-accent">✦</span>
                    {item}
                  </span>
                ))}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
