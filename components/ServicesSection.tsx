'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Property } from '@/types/property'
import { X, Home, Sparkles, Lightbulb, Star, Phone, MessageCircle, ExternalLink } from 'lucide-react'
import { useTheme } from './ThemeProvider'

interface ServicesSectionProps {
  property: Property
  onClose: () => void
}

interface Service {
  id: string
  name: string
  type: 'interior' | 'vastu' | 'lighting' | 'furniture'
  description: string
  partner: string
  rating: number
  startingPrice: string
  verified: boolean
  portfolio?: string[]
}

const mockServices: Service[] = [
  {
    id: '1',
    name: 'Luxury Interior Design Studio',
    type: 'interior',
    description: 'Premium interior design solutions for luxury homes',
    partner: 'Elite Interiors',
    rating: 4.8,
    startingPrice: '₹5L',
    verified: true,
  },
  {
    id: '2',
    name: 'Vastu Expert Consultation',
    type: 'vastu',
    description: 'Expert Vastu guidance and remedies',
    partner: 'Vastu Solutions',
    rating: 4.9,
    startingPrice: '₹15K',
    verified: true,
  },
  {
    id: '3',
    name: 'Premium Lighting Design',
    type: 'lighting',
    description: 'Custom lighting solutions for luxury spaces',
    partner: 'LuxLight Studio',
    rating: 4.7,
    startingPrice: '₹2L',
    verified: true,
  },
]

export function ServicesSection({ property, onClose }: ServicesSectionProps) {
  const { theme } = useTheme()
  const isPremium = property.segment === 'premium'
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  // Filter services based on property segment
  const availableServices = mockServices.filter(service => {
    if (isPremium) {
      return service.type === 'interior' || service.type === 'lighting'
    }
    return true
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-5xl mx-4 max-h-[90vh] overflow-y-auto bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg overflow-hidden border border-sage/20 dark:border-gold/20"
      >
        <div className="sticky top-0 z-10 p-8 border-b border-sage/10 dark:border-gold/20 bg-vintage-white/95 dark:bg-black/95 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-headline font-bold text-charcoal dark:text-warm-white mb-2">
                Home & Lifestyle Services
              </h2>
              <p className="text-sage-dark dark:text-gold-champagne text-sm font-body editorial-text">
                Premium services for {property.title}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-vintage-cream dark:hover:bg-black transition-all"
            >
              <X className="w-5 h-5 text-charcoal dark:text-warm-white" />
            </button>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {availableServices.map((service) => {
              const getIcon = () => {
                switch (service.type) {
                  case 'interior':
                    return Home
                  case 'vastu':
                    return Sparkles
                  case 'lighting':
                    return Lightbulb
                  default:
                    return Home
                }
              }
              const Icon = getIcon()
              const isSage = service.type === 'vastu' || (!isPremium && service.type === 'interior')

              return (
                <motion.div
                  key={service.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-6 rounded-2xl border-2 border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black hover:border-sage dark:hover:border-gold transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-xl bg-sage/20 dark:bg-gold/20 flex items-center justify-center">
                      <Icon className={`w-7 h-7 ${isSage ? 'text-sage dark:text-sage-light' : 'text-gold'}`} />
                    </div>
                    {service.verified && (
                      <div className="px-3 py-1 rounded-full bg-sage/10 dark:bg-gold/10 text-xs font-body font-medium text-sage dark:text-gold">
                        Verified
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-2">
                    {service.name}
                  </h3>
                  <p className="text-sm font-body text-sage-dark dark:text-gold-champagne mb-4 editorial-text">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-gold text-gold" />
                      <span className="text-sm font-body font-medium text-charcoal dark:text-warm-white">
                        {service.rating}
                      </span>
                    </div>
                    <div className="text-sm font-body text-sage-dark dark:text-gold-champagne">
                      by {service.partner}
                    </div>
                    <div className="text-sm font-headline font-semibold text-sage dark:text-gold">
                      Starting {service.startingPrice}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 py-2.5 px-4 rounded-xl bg-sage dark:bg-gold text-white dark:text-black font-body font-medium hover:bg-sage-dark dark:hover:bg-gold-light transition-all">
                      Enquire
                    </button>
                    <button className="p-2.5 rounded-xl border border-sage/20 dark:border-gold/20 hover:bg-sage/10 dark:hover:bg-gold/10 transition-all">
                      <Phone className="w-5 h-5 text-sage dark:text-gold" />
                    </button>
                    <button className="p-2.5 rounded-xl border border-sage/20 dark:border-gold/20 hover:bg-sage/10 dark:hover:bg-gold/10 transition-all">
                      <MessageCircle className="w-5 h-5 text-sage dark:text-gold" />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* AI Service Suggestions */}
          <div className="mt-8 p-6 rounded-2xl bg-vintage-cream/50 dark:bg-black/50 border border-sage/10 dark:border-gold/20">
            <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-4">
              Recommended for This Property
            </h3>
            <div className="space-y-3">
              {property.vastuComplianceScore !== undefined && property.vastuComplianceScore < 80 && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-sage/5 dark:bg-gold/5">
                  <Sparkles className="w-5 h-5 text-sage dark:text-gold mt-0.5" />
                  <div>
                    <p className="text-sm font-body text-charcoal dark:text-warm-white">
                      <strong>Vastu consultation recommended</strong> — This property has a Vastu score of {property.vastuComplianceScore}%. Our experts can suggest improvements.
                    </p>
                  </div>
                </div>
              )}
              {property.area > 2000 && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-sage/5 dark:bg-gold/5">
                  <Home className="w-5 h-5 text-sage dark:text-gold mt-0.5" />
                  <div>
                    <p className="text-sm font-body text-charcoal dark:text-warm-white">
                      <strong>Modular interiors work well</strong> — The {property.area} sqft space is ideal for custom modular solutions.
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

