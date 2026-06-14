'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Video, Clapperboard, Smartphone, Mic, Building2, Sparkles, LayoutGrid, Film } from 'lucide-react'

const services = [
  {
    icon: Video,
    title: 'YouTube Editing',
    description: 'Long-form storytelling that retains viewers and builds loyal audiences. Pacing, chapter flow, and emotional arc — all deliberate.',
  },
  {
    icon: Clapperboard,
    title: 'Brand Commercials',
    description: 'High-impact campaign edits for product launches, brand films, and advertising that convert attention into trust.',
  },
  {
    icon: Smartphone,
    title: 'Reels & Shorts',
    description: 'Vertical-native edits engineered for the scroll. Hook-driven pacing that stops thumbs and drives sharing.',
  },
  {
    icon: Mic,
    title: 'Podcast Editing',
    description: 'Full audio-visual post-production for video podcasts — from raw footage to broadcast-ready episodes with custom motion intros.',
  },
  {
    icon: Building2,
    title: 'Corporate Videos',
    description: 'Internal comms, culture films, and leadership messages that employees actually watch — because they feel worth watching.',
  },
  {
    icon: Sparkles,
    title: 'Motion Graphics',
    description: 'Custom animated titles, lower thirds, transitions, and visual overlays that elevate any production quality instantly.',
  },
  {
    icon: LayoutGrid,
    title: 'Social Media Content',
    description: 'Platform-specific edits across Instagram, LinkedIn, X, and YouTube designed for maximum native performance.',
  },
  {
    icon: Film,
    title: 'Documentary Editing',
    description: 'Long-form narrative structure, interview weaving, and archival integration for brand stories that deserve to be told properly.',
  },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-32 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8" style={{ backgroundColor: 'var(--accent)' }} />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>Services</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6" style={{ color: 'var(--text-primary)' }}>
            What I do<br /><em>exceptionally well</em>
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
            Eight focused disciplines. Each one refined over hundreds of hours and hundreds of projects.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: 'var(--border)' }}>
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="group p-8 cursor-default transition-all duration-500"
                style={{ backgroundColor: 'var(--bg-primary)' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--card-bg)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--bg-primary)')}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center mb-6 transition-all duration-300"
                  style={{ backgroundColor: 'var(--accent-light)', borderRadius: '2px' }}
                >
                  <Icon size={18} style={{ color: 'var(--accent)' }} />
                </div>
                <h3 className="font-display text-xl mb-3" style={{ color: 'var(--text-primary)' }}>
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                  {service.description}
                </p>
                <div
                  className="mt-6 h-px transition-all duration-500 origin-left scale-x-0 group-hover:scale-x-100"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
