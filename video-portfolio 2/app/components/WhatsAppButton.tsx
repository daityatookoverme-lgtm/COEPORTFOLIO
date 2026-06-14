'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { X } from 'lucide-react'

// ✅ CHANGE THIS to your WhatsApp number (with country code, no + or spaces)
const WHATSAPP_NUMBER = '919876543210'
const WHATSAPP_MESSAGE = "Hi Arjun! I'm interested in your video editing services. Can we talk?"

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip bubble */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex items-start gap-3 px-4 py-3 rounded-2xl shadow-2xl max-w-[220px]"
            style={{ backgroundColor: '#fff', border: '1px solid #e5e5e5' }}
          >
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-800 mb-0.5">Chat with Arjun</p>
              <p className="text-xs text-gray-500 leading-relaxed">Typically replies within an hour</p>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-gray-400 hover:text-gray-600 mt-0.5 flex-shrink-0"
            >
              <X size={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main WhatsApp button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, duration: 0.4, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
        style={{ backgroundColor: '#25D366' }}
      >
        {/* Pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: '#25D366' }}
          animate={{ scale: [1, 1.4, 1.4], opacity: [0.6, 0, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        />

        {/* WhatsApp SVG icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="28"
          height="28"
          fill="white"
        >
          <path d="M16 0C7.163 0 0 7.163 0 16c0 2.833.738 5.494 2.027 7.808L0 32l8.418-2.004A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.2a13.14 13.14 0 01-6.7-1.833l-.48-.285-4.996 1.19 1.27-4.847-.313-.497A13.16 13.16 0 012.8 16C2.8 8.71 8.71 2.8 16 2.8S29.2 8.71 29.2 16 23.29 29.2 16 29.2zm7.27-9.67c-.398-.199-2.355-1.163-2.72-1.295-.365-.133-.63-.199-.895.199-.265.398-1.028 1.295-1.26 1.561-.232.266-.465.299-.863.1-.398-.199-1.681-.62-3.201-1.977-1.183-1.057-1.982-2.363-2.213-2.761-.232-.398-.025-.613.174-.811.179-.178.398-.465.597-.697.2-.232.266-.398.398-.664.133-.265.067-.498-.033-.697-.1-.199-.895-2.158-1.227-2.955-.323-.775-.65-.67-.895-.682l-.763-.013c-.265 0-.696.1-1.06.498-.365.398-1.393 1.362-1.393 3.32 0 1.957 1.427 3.848 1.626 4.113.2.265 2.808 4.285 6.803 6.01.95.41 1.692.656 2.27.84.953.303 1.82.26 2.505.158.764-.114 2.355-.963 2.688-1.893.332-.93.332-1.727.232-1.893-.099-.166-.365-.265-.763-.464z" />
        </svg>
      </motion.a>
    </div>
  )
}
