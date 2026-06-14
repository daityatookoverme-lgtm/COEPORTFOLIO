'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, Camera, Video, Briefcase, Send } from 'lucide-react'

const projectTypes = ['YouTube Video', 'Brand Commercial', 'Reels & Shorts', 'Podcast Editing', 'Corporate Video', 'Documentary', 'Other']
const budgetRanges = ['₹15,000 – ₹30,000', '₹30,000 – ₹75,000', '₹75,000 – ₹1,50,000', '₹1,50,000+', 'Let\'s Discuss']

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', type: '', budget: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Connect EmailJS here: emailjs.send('SERVICE_ID','TEMPLATE_ID', form, 'PUBLIC_KEY')
    await new Promise(r => setTimeout(r, 1200))
    setStatus('sent')
  }

  return (
    <section id="contact" className="py-32 px-6" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20">
          {/* Left */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-8" style={{ backgroundColor: 'var(--accent)' }} />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>Contact</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight mb-8" style={{ color: 'var(--text-primary)' }}>
              Let's make<br />something<br /><em>exceptional</em>
            </h2>
            <p className="text-base leading-relaxed mb-12" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
              Whether you have a full brief or just an idea, I'd like to hear it. Most projects begin with a 20-minute call — no obligation.
            </p>

            <div className="space-y-5 mb-12">
              {[
                { icon: Mail, label: 'hello@arjunverma.co' },
                { icon: Phone, label: '+91 98765 43210' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: 'var(--accent-light)', borderRadius: '2px' }}>
                    <Icon size={16} style={{ color: 'var(--accent)' }} />
                  </div>
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{label}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              {[
                { icon: Camera, href: '#', label: 'Instagram' },
                { icon: Video, href: '#', label: 'YouTube' },
                { icon: Briefcase, href: '#', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 border flex items-center justify-center transition-all duration-200"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-tertiary)', borderRadius: '2px' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--accent)'
                    e.currentTarget.style.color = 'var(--accent)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color = 'var(--text-tertiary)'
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            {status === 'sent' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="font-display text-5xl mb-4" style={{ color: 'var(--accent)' }}>✦</div>
                <h3 className="font-display text-3xl mb-4" style={{ color: 'var(--text-primary)' }}>Message received</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>I'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Name + Email */}
                <div className="grid grid-cols-2 gap-4">
                  {(['name', 'email'] as const).map(field => (
                    <div key={field}>
                      <label className="text-xs tracking-widest uppercase block mb-2" style={{ color: 'var(--text-tertiary)' }}>
                        {field === 'name' ? 'Your Name' : 'Email Address'}
                      </label>
                      <input
                        type={field === 'email' ? 'email' : 'text'}
                        value={form[field]}
                        onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                        className="w-full px-4 py-3 text-sm outline-none transition-colors duration-200"
                        style={{
                          backgroundColor: 'var(--card-bg)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-primary)',
                          borderRadius: '2px',
                        }}
                        onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
                        onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                      />
                    </div>
                  ))}
                </div>

                {/* Project type */}
                <div>
                  <label className="text-xs tracking-widest uppercase block mb-2" style={{ color: 'var(--text-tertiary)' }}>Project Type</label>
                  <select
                    value={form.type}
                    onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                    className="w-full px-4 py-3 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--card-bg)',
                      border: '1px solid var(--border)',
                      color: form.type ? 'var(--text-primary)' : 'var(--text-tertiary)',
                      borderRadius: '2px',
                    }}
                  >
                    <option value="" disabled>Select a project type</option>
                    {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="text-xs tracking-widest uppercase block mb-2" style={{ color: 'var(--text-tertiary)' }}>Budget Range</label>
                  <div className="flex flex-wrap gap-2">
                    {budgetRanges.map(b => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setForm(f => ({ ...f, budget: b }))}
                        className="px-3 py-2 text-xs tracking-wide transition-all duration-200"
                        style={{
                          backgroundColor: form.budget === b ? 'var(--accent)' : 'transparent',
                          border: `1px solid ${form.budget === b ? 'var(--accent)' : 'var(--border)'}`,
                          color: form.budget === b ? '#fff' : 'var(--text-secondary)',
                          borderRadius: '2px',
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs tracking-widest uppercase block mb-2" style={{ color: 'var(--text-tertiary)' }}>Tell Me About Your Project</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    rows={5}
                    className="w-full px-4 py-3 text-sm outline-none resize-none"
                    style={{
                      backgroundColor: 'var(--card-bg)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                      borderRadius: '2px',
                    }}
                    placeholder="Describe the project, timeline, and any references..."
                    onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={status === 'sending'}
                  className="w-full flex items-center justify-center gap-3 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300"
                  style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-primary)',
                    borderRadius: '2px',
                    opacity: status === 'sending' ? 0.7 : 1,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--accent)')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--text-primary)')}
                >
                  {status === 'sending' ? 'Sending...' : <>Send Message <Send size={14} /></>}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
