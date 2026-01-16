'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { InfoButton } from './InfoButton'

interface FilterSectionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
  infoTitle?: string
  infoExplanation?: string
  infoWhyMatters?: string
}

export function FilterSection({ 
  title, 
  children, 
  defaultOpen = false,
  infoTitle,
  infoExplanation,
  infoWhyMatters
}: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border border-sage/10 dark:border-gold/20 rounded-2xl overflow-hidden bg-vintage-cream/50 dark:bg-black/50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between hover:bg-vintage-cream dark:hover:bg-black/50 transition-all"
      >
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-headline font-semibold text-charcoal dark:text-warm-white">
            {title}
          </h3>
          {infoTitle && infoExplanation && (
            <InfoButton 
              title={infoTitle}
              explanation={infoExplanation}
              whyMatters={infoWhyMatters}
            />
          )}
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-sage dark:text-gold" />
        ) : (
          <ChevronDown className="w-5 h-5 text-sage dark:text-gold" />
        )}
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 space-y-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

