'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import projects from '../data/projects.json'

const categories = ['All', 'Brand Commercial', 'YouTube Editing', 'Reels & Shorts', 'Corporate Video', 'Documentary', 'Podcast Editing']

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <section id="projects" className="py-32 px-6" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
        >
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-8" style={{ backgroundColor: 'var(--accent)' }} />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>Selected Work</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl leading-tight" style={{ color: 'var(--text-primary)' }}>
              Featured<br /><em>Projects</em>
            </h2>
          </div>
          <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
            A curated selection of work across brands, platforms, and formats.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-4 py-2 text-xs tracking-widest uppercase transition-all duration-200"
              style={{
                backgroundColor: active === cat ? 'var(--text-primary)' : 'transparent',
                color: active === cat ? 'var(--bg-primary)' : 'var(--text-tertiary)',
                border: `1px solid ${active === cat ? 'var(--text-primary)' : 'var(--border)'}`,
                borderRadius: '2px',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: 'var(--border)' }}>
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.7 }}
              className="group relative overflow-hidden cursor-pointer"
              style={{ backgroundColor: 'var(--card-bg)' }}
            >
              {/* Thumbnail placeholder */}
              <div
                className="relative aspect-video overflow-hidden"
                style={{ backgroundColor: 'var(--accent-light)' }}
              >
                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-700 group-hover:scale-105"
                  style={{ backgroundColor: 'var(--accent-light)' }}
                >
                  <span className="font-display text-6xl opacity-20" style={{ color: 'var(--accent)' }}>
                    {project.title[0]}
                  </span>
                </div>
                {/* Overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <ArrowUpRight size={18} color="#fff" />
                  </div>
                </div>

                {/* Category badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 text-xs tracking-widest uppercase"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-secondary)',
                    borderRadius: '2px',
                  }}
                >
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display text-xl" style={{ color: 'var(--text-primary)' }}>
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={16}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 mt-1"
                    style={{ color: 'var(--accent)' }}
                  />
                </div>
                <p className="text-xs mb-1" style={{ color: 'var(--accent)' }}>
                  {project.client}
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs"
                      style={{
                        backgroundColor: 'var(--accent-light)',
                        color: 'var(--text-tertiary)',
                        borderRadius: '2px',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
