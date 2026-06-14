'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, MessageSquare, Heart, Eye, Target } from 'lucide-react'

const reasons = [
  { icon: Zap, title: 'Fast Turnaround', description: 'Most projects delivered in 3–5 business days. Rush delivery available. I respect your timeline as much as my craft.' },
  { icon: MessageSquare, title: 'Clear Communication', description: 'You always know where the project stands. No radio silence, no surprise delays. Direct, professional updates at every stage.' },
  { icon: Heart, title: 'Creative Storytelling', description: 'Every edit has a point of view. I don\'t just assemble footage — I find the story in it and build an emotional arc the audience feels.' },
  { icon: Eye, title: 'Attention to Detail', description: 'Frame-accurate cuts, matched audio, colour-consistent grades, pixel-perfect graphics. The level of finish is non-negotiable.' },
  { icon: Target, title: 'Brand-First Editing', description: 'I study your brand before I touch the timeline. Every edit decision serves your identity, not my aesthetic preferences.' },
]

export default function WhyMe() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-32 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="max-w-2xl mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8" style={{ backgroundColor: 'var(--accent)' }} />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>Why Work With Me</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight" style={{ color: 'var(--text-primary)' }}>
            The standard<br /><em>you should expect</em>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-px" style={{ backgroundColor: 'var(--border)' }}>
          {reasons.map((r, i) => {
            const Icon = r.icon
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.7 }}
                className="p-8 group"
                style={{ backgroundColor: 'var(--bg-primary)' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--card-bg)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--bg-primary)')}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center mb-6"
                  style={{ backgroundColor: 'var(--accent-light)', borderRadius: '2px' }}
                >
                  <Icon size={18} style={{ color: 'var(--accent)' }} />
                </div>
                <h3 className="font-display text-lg mb-3" style={{ color: 'var(--text-primary)' }}>{r.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>{r.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
