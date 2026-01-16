'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Upload, BarChart3, MessageSquare, Video, Plus, 
  TrendingUp, Eye, Users, CheckCircle2, Settings, ArrowLeft
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Settings as SettingsModal } from '@/components/Settings'
import { useUserStore } from '@/store/userStore'

export function BuilderDashboard() {
  const [showSettings, setShowSettings] = useState(false)
  const { clearUser } = useUserStore()
  const stats = [
    { label: 'Active Projects', value: '12', icon: TrendingUp, color: 'gold' },
    { label: 'Total Views', value: '45.2K', icon: Eye, color: 'sage' },
    { label: 'Enquiries', value: '234', icon: MessageSquare, color: 'gold' },
    { label: 'Conversions', value: '18', icon: CheckCircle2, color: 'sage' },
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
                Builder Dashboard
              </h1>
              <p className="text-sage-dark dark:text-gold-champagne font-body editorial-text">
                Manage your projects and track performance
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
            className="p-6 rounded-2xl border-2 border-gold/30 dark:border-gold/30 bg-gold/5 dark:bg-gold/5 hover:border-gold dark:hover:border-gold transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-gold/20 dark:bg-gold/20 flex items-center justify-center mb-4">
              <Plus className="w-6 h-6 text-gold" />
            </div>
            <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-2">
              Upload New Project
            </h3>
            <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
              Add project reels, units, and pricing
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
              View Analytics
            </h3>
            <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
              Track reel views and conversions
            </p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 rounded-2xl border-2 border-sage/30 dark:border-sage/30 bg-sage/5 dark:bg-sage/5 hover:border-sage dark:hover:border-sage transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-sage/20 dark:bg-sage/20 flex items-center justify-center mb-4">
              <Video className="w-6 h-6 text-sage dark:text-sage-light" />
            </div>
            <h3 className="text-xl font-headline font-semibold text-charcoal dark:text-warm-white mb-2">
              Partner Services
            </h3>
            <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
              Videographers, legal, and more
            </p>
          </motion.button>
        </div>

        {/* Recent Activity */}
        <div className="rounded-2xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black p-6">
          <h2 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-vintage-white dark:bg-black">
              <div className="w-10 h-10 rounded-full bg-sage/20 dark:bg-gold/20 flex items-center justify-center">
                <Eye className="w-5 h-5 text-sage dark:text-gold" />
              </div>
              <div className="flex-1">
                <p className="font-body text-charcoal dark:text-warm-white">
                  <strong>Luxury Penthouse</strong> received 45 new views
                </p>
                <p className="text-sm font-body text-sage-dark dark:text-gold-champagne">
                  2 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-vintage-white dark:bg-black">
              <div className="w-10 h-10 rounded-full bg-gold/20 dark:bg-gold/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-gold" />
              </div>
              <div className="flex-1">
                <p className="font-body text-charcoal dark:text-warm-white">
                  <strong>3 new enquiries</strong> for Modern Villa
                </p>
                <p className="text-sm font-body text-sage-dark dark:text-gold-champagne">
                  5 hours ago
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  )
}

