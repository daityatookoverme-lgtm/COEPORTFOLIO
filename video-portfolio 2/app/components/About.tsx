'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2 } from 'lucide-react'

const expertise = [
  'Brand Commercials & Campaigns',
  'YouTube Long-Form Content',
  'Reels, Shorts & Vertical Content',
  'Corporate & Internal Videos',
  'Documentary & Narrative Editing',
  'Podcast Post-Production',
  'Motion Graphics Integration',
  'Color Grading & Audio Mastering',
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-32 px-6" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid md:grid-cols-2 gap-20 items-center">
          {/* Left — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Placeholder frame */}
            <div
              className="relative aspect-[4/5] overflow-hidden"
              style={{ backgroundColor: 'var(--accent-light)', borderRadius: '2px' }}
            >
              <div className="absolute inset-0 flex items-end p-8">
                <div className="border-l-2 pl-4" style={{ borderColor: 'var(--accent)' }}>
                  <div className="font-display text-4xl mb-1" style={{ color: 'var(--text-primary)' }}>5+</div>
                  <div className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-secondary)' }}>Years in Motion</div>
                </div>
              </div>
              {/* Decorative corner lines */}
              <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2" style={{ borderColor: 'var(--accent)' }} />
              <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2" style={{ borderColor: 'var(--accent)' }} />
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-8" style={{ backgroundColor: 'var(--accent)' }} />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>About Me</span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6" style={{ color: 'var(--text-primary)' }}>
              Where editorial<br />
              <em>instinct meets craft</em>
            </h2>

            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
              I'm Arjun Verma — a video editor based in Mumbai with over 5 years of experience working with brands, agencies, and independent creators who take their content seriously.
            </p>
            <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
              My philosophy is simple: every cut is a decision. Pacing, rhythm, color, and sound work together to shape how an audience feels — and feeling drives results. I bring that intentionality to every frame.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {expertise.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.05, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
              {[
                { n: 'Mumbai', l: 'Based In' },
                { n: 'Adobe CC', l: 'Primary Suite' },
                { n: 'DaVinci', l: 'Color Grading' },
              ].map(stat => (
                <div key={stat.l}>
                  <div className="font-display text-xl mb-1" style={{ color: 'var(--text-primary)' }}>{stat.n}</div>
                  <div className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-tertiary)' }}>{stat.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
