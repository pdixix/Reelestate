'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Info, X } from 'lucide-react'
import { useTheme } from './ThemeProvider'

interface InfoButtonProps {
  title: string
  explanation: string
  whyMatters?: string
}

export function InfoButton({ title, explanation, whyMatters }: InfoButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { theme } = useTheme()

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-sage/20 dark:bg-gold/20 hover:bg-sage/30 dark:hover:bg-gold/30 transition-all ml-2"
        aria-label={`Learn more about ${title}`}
      >
        <Info className="w-3.5 h-3.5 text-sage dark:text-gold" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
            />

            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-[101] bg-vintage-white dark:bg-black rounded-t-3xl shadow-editorial-lg border-t border-sage/20 dark:border-gold/20 max-h-[80vh] overflow-y-auto"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-headline font-semibold text-charcoal dark:text-warm-white">
                    {title}
                  </h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg hover:bg-vintage-cream dark:hover:bg-black transition-all"
                  >
                    <X className="w-5 h-5 text-charcoal dark:text-warm-white" />
                  </button>
                </div>

                {/* Explanation */}
                <div className="mb-4">
                  <p className="text-base font-body text-charcoal dark:text-warm-white leading-relaxed editorial-text">
                    {explanation}
                  </p>
                </div>

                {/* Why This Matters */}
                {whyMatters && (
                  <div className="pt-4 border-t border-sage/10 dark:border-gold/20">
                    <h4 className="text-sm font-headline font-semibold text-sage dark:text-gold mb-2 uppercase tracking-wider">
                      Why This Matters
                    </h4>
                    <p className="text-sm font-body text-sage-dark dark:text-gold-champagne leading-relaxed">
                      {whyMatters}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

