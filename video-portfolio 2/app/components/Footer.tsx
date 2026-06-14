'use client'
import { motion } from 'framer-motion'
import { Camera, Video, Briefcase, ArrowUp } from 'lucide-react'

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Results', href: '#results' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="border-t py-16 px-6" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          {/* Logo + tagline */}
          <div className="max-w-xs">
            <div className="font-display text-2xl mb-3" style={{ color: 'var(--text-primary)' }}>
              Arjun<span className="text-accent">.</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-tertiary)', fontWeight: 300 }}>
              Premium video editing for brands, agencies, and creators who demand work that commands attention.
            </p>
          </div>

          {/* Nav */}
          <div>
            <div className="text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--text-tertiary)' }}>Navigation</div>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--text-tertiary)' }}>Contact</div>
            <div className="space-y-2">
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>hello@arjunverma.co</div>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>+91 98765 43210</div>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Mumbai, India</div>
            </div>
            <div className="flex gap-3 mt-4">
              {[
                { icon: Camera, href: '#' },
                { icon: Video, href: '#' },
                { icon: Briefcase, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-8 h-8 border flex items-center justify-center transition-all duration-200"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-tertiary)', borderRadius: '2px' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-tertiary)' }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t gap-4" style={{ borderColor: 'var(--border)' }}>
          <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
            © {new Date().getFullYear()} Arjun Verma. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-xs tracking-widest uppercase transition-colors duration-200"
            style={{ color: 'var(--text-tertiary)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-tertiary)')}
          >
            Back to top <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  )
}
