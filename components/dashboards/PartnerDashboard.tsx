'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  MessageSquare, CheckCircle2, Clock, Star, 
  Users, TrendingUp, Settings, FileText, ArrowLeft
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Settings as SettingsModal } from '@/components/Settings'
import { useUserStore } from '@/store/userStore'

export function PartnerDashboard() {
  const [showSettings, setShowSettings] = useState(false)
  const { partnerCategory, clearUser } = useUserStore()
  
  const stats = [
    { label: 'Active Requests', value: '8', icon: Clock, color: 'gold' },
    { label: 'Active Clients', value: '24', icon: Users, color: 'sage' },
    { label: 'Completed', value: '156', icon: CheckCircle2, color: 'gold' },
    { label: 'Rating', value: '4.8', icon: Star, color: 'sage' },
  ]

  const getCategoryTitle = () => {
    switch (partnerCategory) {
      case 'legal':
        return 'Legal Team Dashboard'
      case 'vastu':
        return 'Vastu Services Dashboard'
      case 'videographer':
        return 'Videographer Dashboard'
      case 'loans':
        return 'Loan & Finance Dashboard'
      default:
        return 'Partner Dashboard'
    }
  }

  return (
    <div className="min-h-screen bg-vintage-white dark:bg-black">
      {/* Header */}
      <div className="p-8 border-b border-sage/10 dark:border-gold/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={clearUser}
              className="p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all"
              title="Back to Role Selection"
            >
              <ArrowLeft className="w-5 h-5 text-sage dark:text-gold" />
            </button>
            <div>
              <h1 className="text-4xl font-headline font-bold text-charcoal dark:text-warm-white mb-2">
                {getCategoryTitle()}
              </h1>
              <p className="text-sage-dark dark:text-gold-champagne font-body editorial-text">
                Manage requests, clients, and services
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle variant="minimal" />
            <button
              onClick={() => setShowSettings(true)}
              className="p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all"
            >
              <Settings className="w-5 h-5 text-sage dark:text-gold" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            const isGold = stat.color === 'gold'
            return (
              <div
                key={stat.label}
                className="p-6 rounded-2xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black"
              >
                <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${
                  isGold ? 'bg-gold/20 dark:bg-gold/20' : 'bg-sage/20 dark:bg-sage/20'
                }`}>
                  <Icon className={`w-6 h-6 ${isGold ? 'text-gold' : 'text-sage dark:text-sage-light'}`} />
                </div>
                <div className="text-3xl font-headline font-bold text-charcoal dark:text-warm-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-body text-sage-dark dark:text-gold-champagne">
                  {stat.label}
                </div>
              </div>
            )
          })}
        </div>

        {/* Recent Requests */}
        <div className="rounded-2xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black p-6 mb-8">
          <h2 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white mb-4">
            Recent Requests
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-vintage-white dark:bg-black">
              <div className="w-10 h-10 rounded-full bg-sage/20 dark:bg-gold/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-sage dark:text-gold" />
              </div>
              <div className="flex-1">
                <p className="font-body text-charcoal dark:text-warm-white">
                  <strong>New request</strong> for {partnerCategory === 'legal' ? 'document review' : partnerCategory === 'vastu' ? 'Vastu consultation' : partnerCategory === 'videographer' ? 'property shoot' : 'loan application'}
                </p>
                <p className="text-sm font-body text-sage-dark dark:text-gold-champagne">
                  Luxury Penthouse • 1 hour ago
                </p>
              </div>
              <button className="px-4 py-2 rounded-xl bg-sage dark:bg-gold text-white dark:text-black font-body font-medium">
                View
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 rounded-2xl border-2 border-sage/30 dark:border-sage/30 bg-sage/5 dark:bg-sage/5 hover:border-sage dark:hover:border-sage transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-sage/20 dark:bg-sage/20 flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-sage dark:text-sage-light" />
            </div>
            <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-2">
              View All Requests
            </h3>
            <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
              Manage pending and active requests
            </p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 rounded-2xl border-2 border-gold/30 dark:border-gold/30 bg-gold/5 dark:bg-gold/5 hover:border-gold dark:hover:border-gold transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-gold/20 dark:bg-gold/20 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-gold" />
            </div>
            <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-2">
              Performance & Earnings
            </h3>
            <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
              Track ratings, reviews, and earnings
            </p>
          </motion.button>
        </div>
      </div>
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  )
}

