'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Play, X } from 'lucide-react'

const videos = [
  { id: '1', title: 'Official Showreel 2024', category: 'Showreel', youtubeId: 'dQw4w9WgXcQ', description: 'A 3-minute overview of the best work from 2024 across all categories.' },
  { id: '2', title: 'Brand Campaign Reel', category: 'Commercial', youtubeId: 'dQw4w9WgXcQ', description: 'Selected cuts from brand and commercial work.' },
  { id: '3', title: 'Cinematic Storytelling', category: 'Documentary', youtubeId: 'dQw4w9WgXcQ', description: 'Documentary and long-form narrative samples.' },
]

export default function VideoShowcase() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [modal, setModal] = useState<string | null>(null)

  return (
    <section id="videos" className="py-32 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8" style={{ backgroundColor: 'var(--accent)' }} />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>Watch</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6" style={{ color: 'var(--text-primary)' }}>
            The Work,<br /><em>in motion</em>
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
            Reels and selected cuts. Replace these embed IDs with your own YouTube or Vimeo videos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px" style={{ backgroundColor: 'var(--border)' }}>
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="group cursor-pointer"
              style={{ backgroundColor: 'var(--card-bg)' }}
              onClick={() => setModal(video.youtubeId)}
            >
              <div
                className="relative aspect-video flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: 'var(--accent-light)' }}
              >
                <motion.div
                  className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: 'var(--text-primary)' }}
                >
                  <Play size={20} fill="currentColor" style={{ color: 'var(--bg-primary)', marginLeft: '2px' }} />
                </motion.div>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </div>
              <div className="p-6">
                <span className="text-xs tracking-widest uppercase mb-2 block" style={{ color: 'var(--accent)' }}>
                  {video.category}
                </span>
                <h3 className="font-display text-xl mb-2" style={{ color: 'var(--text-primary)' }}>{video.title}</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>{video.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.9)' }}
          onClick={() => setModal(null)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="relative w-full max-w-4xl aspect-video"
            onClick={e => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${modal}?autoplay=1`}
              className="w-full h-full"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
            <button
              className="absolute -top-10 right-0 text-white p-2"
              onClick={() => setModal(null)}
            >
              <X size={24} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
