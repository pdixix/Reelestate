'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Property } from '@/types/property'
import { 
  FileText, PenTool, MessageCircle, Phone, Home, Sparkles, 
  Lightbulb, Scale, Calendar, GitCompare, X, ChevronRight
} from 'lucide-react'
import { ESignModal } from './ESignModal'
import { LegalAssistance } from './LegalAssistance'
import { ServicesSection } from './ServicesSection'
import { DocumentVault } from './DocumentVault'

interface NextStepsProps {
  property: Property
  onClose: () => void
}

export function NextSteps({ property, onClose }: NextStepsProps) {
  const [activeView, setActiveView] = useState<'dashboard' | 'esign' | 'legal' | 'services' | 'vault'>('dashboard')

  const nextStepsCards = [
    {
      id: 'legal',
      title: 'Start Legal Process',
      description: 'Begin document verification and legal checks',
      icon: Scale,
      color: 'sage',
      action: () => setActiveView('legal'),
    },
    {
      id: 'esign',
      title: 'E-Sign Documents',
      description: 'Sign offer letters and agreements digitally',
      icon: PenTool,
      color: 'gold',
      action: () => setActiveView('esign'),
    },
    {
      id: 'legal-chat',
      title: 'Talk to Legal Team',
      description: 'Chat with our legal experts',
      icon: MessageCircle,
      color: 'sage',
      action: () => setActiveView('legal'),
    },
    {
      id: 'services',
      title: 'Interior & Home Services',
      description: 'Explore interior design and furnishing',
      icon: Home,
      color: 'gold',
      action: () => setActiveView('services'),
    },
    {
      id: 'vastu',
      title: 'Vastu Consultation',
      description: 'Get expert Vastu guidance',
      icon: Sparkles,
      color: 'sage',
      action: () => setActiveView('services'),
    },
    {
      id: 'lighting',
      title: 'Lighting & Furnishing',
      description: 'Premium lighting and furniture solutions',
      icon: Lightbulb,
      color: 'gold',
      action: () => setActiveView('services'),
    },
    {
      id: 'compare',
      title: 'Compare with Similar Properties',
      description: 'See how this compares to other options',
      icon: GitCompare,
      color: 'sage',
      action: () => {},
    },
    {
      id: 'visit',
      title: 'Schedule Site Visit',
      description: 'Book a physical property viewing',
      icon: Calendar,
      color: 'gold',
      action: () => {},
    },
  ]

  if (activeView === 'esign') {
    return <ESignModal property={property} onClose={() => setActiveView('dashboard')} />
  }

  if (activeView === 'legal') {
    return <LegalAssistance property={property} onClose={() => setActiveView('dashboard')} />
  }

  if (activeView === 'services') {
    return <ServicesSection property={property} onClose={() => setActiveView('dashboard')} />
  }

  if (activeView === 'vault') {
    return <DocumentVault onClose={() => setActiveView('dashboard')} />
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg overflow-hidden border border-sage/20 dark:border-gold/20"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-8 border-b border-sage/10 dark:border-gold/20 bg-vintage-white/95 dark:bg-black/95 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-headline font-bold text-charcoal dark:text-warm-white mb-2">
                Next Steps
              </h2>
              <p className="text-sage-dark dark:text-gold-champagne text-sm font-body editorial-text">
                {property.title} • {property.location}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveView('vault')}
                className="px-4 py-2 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all text-charcoal dark:text-warm-white font-body font-medium"
              >
                Document Vault
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-vintage-cream dark:hover:bg-black transition-all"
              >
                <X className="w-5 h-5 text-charcoal dark:text-warm-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Next Steps Cards Grid */}
        <div className="p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {nextStepsCards.map((card) => {
              const Icon = card.icon
              const isSage = card.color === 'sage'
              
              return (
                <motion.button
                  key={card.id}
                  onClick={card.action}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    isSage
                      ? 'border-sage/30 dark:border-sage/30 bg-sage/5 dark:bg-sage/5 hover:border-sage dark:hover:border-sage hover:bg-sage/10 dark:hover:bg-sage/10'
                      : 'border-gold/30 dark:border-gold/30 bg-gold/5 dark:bg-gold/5 hover:border-gold dark:hover:border-gold hover:bg-gold/10 dark:hover:bg-gold/10'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${
                    isSage
                      ? 'bg-sage/20 dark:bg-sage/20'
                      : 'bg-gold/20 dark:bg-gold/20'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      isSage ? 'text-sage dark:text-sage-light' : 'text-gold'
                    }`} />
                  </div>
                  <h3 className="text-lg font-headline font-semibold text-charcoal dark:text-warm-white mb-1">
                    {card.title}
                  </h3>
                  <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
                    {card.description}
                  </p>
                  <div className="mt-4 flex items-center text-sage dark:text-gold">
                    <span className="text-sm font-body font-medium">Get Started</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* AI Service Suggestions */}
          <div className="mt-8 p-6 rounded-2xl bg-vintage-cream/50 dark:bg-black/50 border border-sage/10 dark:border-gold/20">
            <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-4">
              AI Recommendations
            </h3>
            <div className="space-y-3">
              {property.vastuComplianceScore !== undefined && property.vastuComplianceScore < 80 && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-sage/5 dark:bg-gold/5">
                  <Sparkles className="w-5 h-5 text-sage dark:text-gold mt-0.5" />
                  <div>
                    <p className="text-sm font-body text-charcoal dark:text-warm-white">
                      <strong>Vastu consultation recommended</strong> — This property has a Vastu score of {property.vastuComplianceScore}%. Our experts can suggest improvements to enhance positive energy flow.
                    </p>
                  </div>
                </div>
              )}
              {property.ceilingHeight && property.ceilingHeight > 10 && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-sage/5 dark:bg-gold/5">
                  <Lightbulb className="w-5 h-5 text-sage dark:text-gold mt-0.5" />
                  <div>
                    <p className="text-sm font-body text-charcoal dark:text-warm-white">
                      <strong>Premium lighting can enhance ceiling height perception</strong> — With {property.ceilingHeight}ft ceilings, strategic lighting design can create a more spacious and luxurious feel.
                    </p>
                  </div>
                </div>
              )}
              {property.area > 2000 && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-sage/5 dark:bg-gold/5">
                  <Home className="w-5 h-5 text-sage dark:text-gold mt-0.5" />
                  <div>
                    <p className="text-sm font-body text-charcoal dark:text-warm-white">
                      <strong>This layout works well with modular interiors</strong> — The {property.area} sqft space is ideal for custom modular solutions that maximize functionality and aesthetics.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

