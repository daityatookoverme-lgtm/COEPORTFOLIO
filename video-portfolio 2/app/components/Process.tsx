'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  { num: '01', title: 'Discovery', description: 'We begin with a detailed brief call. I learn the brand, the audience, the goal, and the feeling you want the edit to create.' },
  { num: '02', title: 'Strategy', description: "Before cutting, I build an edit strategy — the narrative arc, pacing map, and visual references that'll guide every decision." },
  { num: '03', title: 'Editing', description: 'The craft phase. Footage assembly, pacing, music, sound design, graphics, and colour — executed at the highest standard.' },
  { num: '04', title: 'Revisions', description: 'Two structured feedback rounds. I listen, refine, and deliver. No death-by-a-thousand-tweaks; focused, decisive revision.' },
  { num: '05', title: 'Delivery', description: 'Final exports in every format you need — platform-optimised files, ready for upload and immediate distribution.' },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-32 px-6" style={{ backgroundColor: 'var(--bg-secondary)' }}>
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
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>Process</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight" style={{ color: 'var(--text-primary)' }}>
            How the work<br /><em>gets done</em>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px hidden md:block"
            style={{ backgroundColor: 'var(--border)' }}
          />

          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                className="relative md:pl-20 py-10 border-b"
                style={{ borderColor: 'var(--border)' }}
              >
                {/* Node */}
                <div
                  className="hidden md:flex absolute left-0 top-10 w-12 h-12 items-center justify-center font-display text-sm"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border)',
                    color: 'var(--accent)',
                    borderRadius: '2px',
                  }}
                >
                  {step.num}
                </div>

                <div className="md:flex items-start gap-12">
                  <span className="md:hidden text-xs tracking-widest uppercase mb-3 block" style={{ color: 'var(--accent)' }}>
                    {step.num}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl w-48 flex-shrink-0 mb-3 md:mb-0" style={{ color: 'var(--text-primary)' }}>
                    {step.title}
                  </h3>
                  <p className="text-base leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
