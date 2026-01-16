'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Upload, BarChart3, MessageSquare, Video, Plus, 
  TrendingUp, Eye, Users, CheckCircle2, Settings, Shield, ArrowLeft
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Settings as SettingsModal } from '@/components/Settings'
import { useUserStore } from '@/store/userStore'

export function AgentDashboard() {
  const [showSettings, setShowSettings] = useState(false)
  const { clearUser } = useUserStore()
  const stats = [
    { label: 'Active Listings', value: '24', icon: TrendingUp, color: 'sage' },
    { label: 'Reel Views', value: '12.5K', icon: Eye, color: 'gold' },
    { label: 'Leads', value: '156', icon: Users, color: 'sage' },
    { label: 'Verified', value: 'Yes', icon: Shield, color: 'gold' },
  ]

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
                Agent Dashboard
              </h1>
              <p className="text-sage-dark dark:text-gold-champagne font-body editorial-text">
                Manage listings, respond to enquiries, grow your business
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

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 rounded-2xl border-2 border-sage/30 dark:border-sage/30 bg-sage/5 dark:bg-sage/5 hover:border-sage dark:hover:border-sage transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-sage/20 dark:bg-sage/20 flex items-center justify-center mb-4">
              <Plus className="w-6 h-6 text-sage dark:text-sage-light" />
            </div>
            <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-2">
              Upload Property Reel
            </h3>
            <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
              Add new listing with video reel
            </p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 rounded-2xl border-2 border-gold/30 dark:border-gold/30 bg-gold/5 dark:bg-gold/5 hover:border-gold dark:hover:border-gold transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-gold/20 dark:bg-gold/20 flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-gold" />
            </div>
            <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-2">
              View Enquiries
            </h3>
            <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
              Respond to leads and messages
            </p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 rounded-2xl border-2 border-sage/30 dark:border-sage/30 bg-sage/5 dark:bg-sage/5 hover:border-sage dark:hover:border-sage transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-sage/20 dark:bg-sage/20 flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-sage dark:text-sage-light" />
            </div>
            <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-2">
              Performance Analytics
            </h3>
            <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
              Track reel stats and conversions
            </p>
          </motion.button>
        </div>
      </div>
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  )
}

