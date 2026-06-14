'use client'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      {/* Accent orb */}
      <div
        className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--accent-light) 0%, transparent 70%)',
          filter: 'blur(80px)',
          opacity: 0.6,
        }}
      />

      <div className="max-w-7xl mx-auto w-full pt-32 pb-20">
        <div className="max-w-5xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0 }}
            className="flex items-center gap-4 mb-10"
          >
            <div className="h-px w-12 bg-accent" />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>
              Video Editor & Motion Artist
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="font-display leading-[1.05] tracking-tight mb-8"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', color: 'var(--text-primary)' }}
          >
            Crafting Stories
            <br />
            <em>Through Motion</em>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="text-lg md:text-xl leading-relaxed max-w-xl mb-14"
            style={{ color: 'var(--text-secondary)', fontWeight: 300 }}
          >
            Premium video editing for brands, agencies, and creators who demand work that commands attention — and earns trust.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300"
              style={{ backgroundColor: 'var(--text-primary)', color: 'var(--bg-primary)', borderRadius: '2px' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--accent)'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--bg-primary)' }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase font-medium border transition-all duration-300"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', borderRadius: '2px' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 pt-10 border-t grid grid-cols-2 md:grid-cols-4 gap-8"
          style={{ borderColor: 'var(--border)' }}
        >
          {[
            { n: '5+', l: 'Years Experience' },
            { n: '150+', l: 'Projects Delivered' },
            { n: '850M+', l: 'Views Generated' },
            { n: '40+', l: 'Brand Clients' },
          ].map(stat => (
            <div key={stat.l}>
              <div className="font-display text-3xl md:text-4xl mb-1" style={{ color: 'var(--text-primary)' }}>
                {stat.n}
              </div>
              <div className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-tertiary)' }}>
                {stat.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--text-tertiary)' }}>Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown size={16} style={{ color: 'var(--text-tertiary)' }} />
        </motion.div>
      </motion.div>
    </section>
  )
}
