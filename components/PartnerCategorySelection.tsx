'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { PartnerCategory } from '@/types/user'
import { Scale, Sparkles, Video, CreditCard, ArrowRight, X, Settings, ArrowLeft } from 'lucide-react'
import { useUserStore } from '@/store/userStore'
import { ThemeToggle } from './ThemeToggle'

interface PartnerCategorySelectionProps {
  onCategorySelected: (category: PartnerCategory) => void
  onBack: () => void
}

const categories = [
  {
    id: 'legal' as PartnerCategory,
    title: 'Legal Team',
    description: 'Document review, e-sign flows, legal guidance',
    icon: Scale,
    color: 'sage',
  },
  {
    id: 'vastu' as PartnerCategory,
    title: 'Vastu Services',
    description: 'Vastu analysis, scoring, consultation',
    icon: Sparkles,
    color: 'gold',
  },
  {
    id: 'videographer' as PartnerCategory,
    title: 'Videographer Services',
    description: 'Property shoots, reel creation, walkthroughs',
    icon: Video,
    color: 'sage',
  },
  {
    id: 'loans' as PartnerCategory,
    title: 'Loan & Finance Partners',
    description: 'Home loans, interior loans, eligibility checks',
    icon: CreditCard,
    color: 'gold',
  },
]

export function PartnerCategorySelection({ onCategorySelected, onBack }: PartnerCategorySelectionProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)
  const { setPartnerCategory } = useUserStore()

  const handleCategorySelect = (category: PartnerCategory) => {
    setPartnerCategory(category)
    onCategorySelected(category)
  }

  return (
    <div className="min-h-screen bg-vintage-white dark:bg-black flex items-center justify-center p-6">
      {/* Theme Toggle and Settings */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        <ThemeToggle variant="minimal" />
        <button className="p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all">
          <Settings className="w-5 h-5 text-sage dark:text-gold" />
        </button>
      </div>

      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12 relative">
          <button
            onClick={onBack}
            className="absolute left-0 top-0 p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all"
            title="Back to Role Selection"
          >
            <ArrowLeft className="w-5 h-5 text-sage dark:text-gold" />
          </button>
          <h1 className="text-4xl font-headline font-bold text-charcoal dark:text-warm-white mb-4">
            Select Partner Category
          </h1>
          <p className="text-lg font-body text-sage-dark dark:text-gold-champagne editorial-text">
            Choose your service category as an In-App Partner
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            const isHovered = hoveredCategory === category.id
            const isSage = category.color === 'sage'

            return (
              <motion.button
                key={category.id}
                onClick={() => handleCategorySelect(category.id)}
                onHoverStart={() => setHoveredCategory(category.id)}
                onHoverEnd={() => setHoveredCategory(null)}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`p-8 rounded-3xl border-2 transition-all text-left relative overflow-hidden ${
                  isSage
                    ? 'border-sage/30 dark:border-sage/30 bg-sage/5 dark:bg-sage/5 hover:border-sage dark:hover:border-sage hover:bg-sage/10 dark:hover:bg-sage/10'
                    : 'border-gold/30 dark:border-gold/30 bg-gold/5 dark:bg-gold/5 hover:border-gold dark:hover:border-gold hover:bg-gold/10 dark:hover:bg-gold/10'
                }`}
              >
                <motion.div
                  className={`absolute inset-0 ${
                    isSage
                      ? 'bg-gradient-to-br from-sage/5 to-transparent dark:from-sage/10 dark:to-transparent'
                      : 'bg-gradient-to-br from-gold/5 to-transparent dark:from-gold/10 dark:to-transparent'
                  }`}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center ${
                    isSage
                      ? 'bg-sage/20 dark:bg-sage/20'
                      : 'bg-gold/20 dark:bg-gold/20'
                  }`}>
                    <Icon className={`w-8 h-8 ${
                      isSage ? 'text-sage dark:text-sage-light' : 'text-gold'
                    }`} />
                  </div>

                  <h2 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white mb-3">
                    {category.title}
                  </h2>
                  <p className="text-base font-body text-sage-dark dark:text-gold-champagne editorial-text mb-6">
                    {category.description}
                  </p>

                  <div className="flex items-center gap-2 text-sage dark:text-gold">
                    <span className="text-sm font-body font-medium">Continue</span>
                    <motion.div
                      animate={{ x: isHovered ? 4 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

