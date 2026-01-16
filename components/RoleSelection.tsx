'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { UserRole } from '@/types/user'
import { Building2, Briefcase, Home, Users, ArrowRight, Settings } from 'lucide-react'
import { useUserStore } from '@/store/userStore'
import { useTheme } from './ThemeProvider'
import { ThemeToggle } from './ThemeToggle'

interface RoleSelectionProps {
  onRoleSelected: (role: UserRole) => void
}

const roles = [
  {
    id: 'builder' as UserRole,
    title: 'Builder',
    description: 'Upload projects, manage listings, showcase amenities',
    icon: Building2,
    color: 'gold',
  },
  {
    id: 'agent' as UserRole,
    title: 'Real Estate Agent / Broker',
    description: 'Manage listings, respond to enquiries, grow your business',
    icon: Briefcase,
    color: 'sage',
  },
  {
    id: 'buyer' as UserRole,
    title: 'Buyer / Renter',
    description: 'Discover properties, get AI assistance, complete transactions',
    icon: Home,
    color: 'sage',
  },
  {
    id: 'partner' as UserRole,
    title: 'In-App Partner',
    description: 'Legal, Vastu, Videographer, Loans & other services',
    icon: Users,
    color: 'gold',
  },
]

export function RoleSelection({ onRoleSelected }: RoleSelectionProps) {
  const [hoveredRole, setHoveredRole] = useState<string | null>(null)
  const { theme } = useTheme()
  const { setRole } = useUserStore()

  const handleRoleSelect = (role: UserRole) => {
    setRole(role)
    onRoleSelected(role)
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

      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-headline font-bold text-charcoal dark:text-warm-white mb-4">
            Welcome to ReelEstate
          </h1>
          <p className="text-xl font-body text-sage-dark dark:text-gold-champagne editorial-text">
            Filtered for Excellence
          </p>
          <p className="text-base font-body text-sage-dark dark:text-gold-champagne mt-4 editorial-text">
            Select your role to get started
          </p>
        </div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role) => {
            const Icon = role.icon
            const isHovered = hoveredRole === role.id
            const isGold = role.color === 'gold'

            return (
              <motion.button
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                onHoverStart={() => setHoveredRole(role.id)}
                onHoverEnd={() => setHoveredRole(null)}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`p-8 rounded-3xl border-2 transition-all text-left relative overflow-hidden ${
                  isGold
                    ? 'border-gold/30 dark:border-gold/30 bg-gold/5 dark:bg-gold/5 hover:border-gold dark:hover:border-gold hover:bg-gold/10 dark:hover:bg-gold/10'
                    : 'border-sage/30 dark:border-sage/30 bg-sage/5 dark:bg-sage/5 hover:border-sage dark:hover:border-sage hover:bg-sage/10 dark:hover:bg-sage/10'
                }`}
              >
                {/* Animated Background */}
                <motion.div
                  className={`absolute inset-0 ${
                    isGold
                      ? 'bg-gradient-to-br from-gold/5 to-transparent dark:from-gold/10 dark:to-transparent'
                      : 'bg-gradient-to-br from-sage/5 to-transparent dark:from-sage/10 dark:to-transparent'
                  }`}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center ${
                    isGold
                      ? 'bg-gold/20 dark:bg-gold/20'
                      : 'bg-sage/20 dark:bg-sage/20'
                  }`}>
                    <Icon className={`w-8 h-8 ${
                      isGold ? 'text-gold' : 'text-sage dark:text-sage-light'
                    }`} />
                  </div>

                  <h2 className="text-3xl font-headline font-bold text-charcoal dark:text-warm-white mb-3">
                    {role.title}
                  </h2>
                  <p className="text-base font-body text-sage-dark dark:text-gold-champagne editorial-text mb-6">
                    {role.description}
                  </p>

                  <div className="flex items-center gap-2 text-sage dark:text-gold">
                    <span className="text-sm font-body font-medium">Get Started</span>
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

        {/* Footer Note */}
        <p className="text-center text-sm font-body text-sage-dark dark:text-gold-champagne mt-8 editorial-text">
          You can change your role later from settings
        </p>
      </div>
    </div>
  )
}

