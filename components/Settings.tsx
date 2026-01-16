'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, User, Palette, Bell, FileText, Handshake, Shield, CreditCard,
  Globe, HelpCircle, Info, ChevronRight, Search, ArrowLeft, Settings as SettingsIcon,
  Camera, Mail, Phone, CheckCircle2, Moon, Sun, Volume2, Eye,
  Download, Upload, Trash2, Lock, Smartphone, Activity,
  Clock, MessageSquare, BookOpen, AlertCircle, ExternalLink
} from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { useUserStore } from '@/store/userStore'

interface SettingsProps {
  onClose: () => void
}

export function Settings({ onClose }: SettingsProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const { theme, toggleTheme } = useTheme()
  const { selectedRole, clearUser } = useUserStore()
  const isPremiumTheme = theme === 'dark'

  const sections = [
    {
      id: 'account',
      title: 'Account & Profile',
      icon: User,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'appearance',
      title: 'Appearance & Experience',
      icon: Palette,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'ai',
      title: 'AI Assistant & Voice',
      icon: Volume2,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: Bell,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'documents',
      title: 'Documents & Legal',
      icon: FileText,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'services',
      title: 'Services & Partners',
      icon: Handshake,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'privacy',
      title: 'Privacy & Security',
      icon: Shield,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'payments',
      title: 'Payments & Subscriptions',
      icon: CreditCard,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'language',
      title: 'Language & Region',
      icon: Globe,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'help',
      title: 'Help & Support',
      icon: HelpCircle,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
    {
      id: 'about',
      title: 'About ReelEstate',
      icon: Info,
      color: isPremiumTheme ? 'gold' : 'sage',
    },
  ]

  const filteredSections = sections.filter(section =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const renderSectionContent = () => {
    if (!activeSection) return null

    switch (activeSection) {
      case 'account':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-headline text-2xl font-bold text-charcoal dark:text-warm-white mb-4">Edit Profile</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-sage/10 dark:bg-gold/10 flex items-center justify-center">
                    <Camera className="w-8 h-8 text-sage dark:text-gold" />
                  </div>
                  <button className="px-4 py-2 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all text-sage dark:text-gold font-body">
                    Change Photo
                  </button>
                </div>
                <div>
                  <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Name</label>
                  <input
                    type="text"
                    defaultValue="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                  />
                </div>
                <div>
                  <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Role</label>
                  <div className="px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body">
                    {selectedRole === 'builder' && 'Builder'}
                    {selectedRole === 'agent' && 'Real Estate Agent / Broker'}
                    {selectedRole === 'buyer' && 'Buyer / Renter'}
                    {selectedRole === 'partner' && 'In-App Partner'}
                  </div>
                  <button
                    onClick={() => {
                      clearUser()
                      onClose()
                    }}
                    className="mt-2 px-4 py-2 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all text-sage dark:text-gold font-body text-sm"
                  >
                    Switch Role
                  </button>
                </div>
                <div>
                  <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Phone</label>
                  <input
                    type="tel"
                    defaultValue="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                  />
                </div>
                <div>
                  <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="john.doe@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                  />
                </div>
                <div className="flex items-center gap-2 p-4 rounded-xl bg-sage/5 dark:bg-gold/5 border border-sage/10 dark:border-gold/10">
                  <CheckCircle2 className="w-5 h-5 text-sage dark:text-gold" />
                  <span className="font-body text-sm text-charcoal dark:text-warm-white">Identity Verified</span>
                </div>
              </div>
            </div>
          </div>
        )

      case 'appearance':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-headline text-2xl font-bold text-charcoal dark:text-warm-white mb-4">Theme Mode</h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => theme !== 'light' && toggleTheme()}
                  className={`p-6 rounded-2xl border-2 transition-all ${
                    theme === 'light'
                      ? 'border-sage dark:border-gold bg-sage/5 dark:bg-gold/5'
                      : 'border-sage/20 dark:border-gold/20 hover:border-sage/50 dark:hover:border-gold/50'
                  }`}
                >
                  <Sun className={`w-8 h-8 mb-3 ${theme === 'light' ? 'text-sage dark:text-gold' : 'text-sage/50 dark:text-gold/50'}`} />
                  <h4 className="font-headline font-semibold text-lg text-charcoal dark:text-warm-white mb-1">Vintage Light</h4>
                  <p className="text-sm font-body text-sage-dark dark:text-gold-champagne">Sage & Vintage White</p>
                </button>
                <button
                  onClick={() => theme !== 'dark' && toggleTheme()}
                  className={`p-6 rounded-2xl border-2 transition-all ${
                    theme === 'dark'
                      ? 'border-gold bg-gold/5'
                      : 'border-gold/20 hover:border-gold/50'
                  }`}
                >
                  <Moon className={`w-8 h-8 mb-3 ${theme === 'dark' ? 'text-gold' : 'text-gold/50'}`} />
                  <h4 className="font-headline font-semibold text-lg text-charcoal dark:text-warm-white mb-1">Premium Dark</h4>
                  <p className="text-sm font-body text-sage-dark dark:text-gold-champagne">Black & Gold</p>
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Font Size</label>
              <select className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold">
                <option>Standard</option>
                <option>Large</option>
                <option>Extra Large</option>
              </select>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <div>
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Animation Intensity</p>
                <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">Standard / Reduced</p>
              </div>
              <select className="px-4 py-2 rounded-lg border border-sage/20 dark:border-gold/20 bg-vintage-white dark:bg-black text-charcoal dark:text-warm-white font-body">
                <option>Standard</option>
                <option>Reduced</option>
              </select>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <div>
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Reel Autoplay</p>
                <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">Automatically play reels</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold" />
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <div>
                <p className="font-body font-medium text-charcoal dark:text-warm-white">High-Quality Video</p>
                <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">Wi-Fi only option</p>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold" />
            </div>
          </div>
        )

      case 'ai':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <div>
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Enable AI Assistant</p>
                <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">Get AI-powered property recommendations</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold" />
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <div>
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Voice Assistant</p>
                <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">Enable voice interactions</p>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold" />
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Voice Speed</label>
              <input type="range" min="0.5" max="2" step="0.1" defaultValue="1" className="w-full" />
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <div>
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Text-Only Mode</p>
                <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">Disable voice features</p>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold" />
            </div>
            <div className="flex items-center gap-2 p-4 rounded-xl bg-sage/5 dark:bg-gold/5 border border-sage/10 dark:border-gold/10">
              <Info className="w-5 h-5 text-sage dark:text-gold" />
              <p className="font-body text-sm text-charcoal dark:text-warm-white">
                AI conversations are processed securely. Your data is never shared with third parties.
              </p>
            </div>
            <button className="w-full px-4 py-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all text-sage dark:text-gold font-body">
              Clear AI History
            </button>
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-4">
            {[
              { label: 'New Property Alerts', desc: 'Get notified about new listings' },
              { label: 'Price Change Alerts', desc: 'Track price updates' },
              { label: 'Saved Property Updates', desc: 'Updates on your saved properties' },
              { label: 'Legal Document Updates', desc: 'Important document notifications' },
              { label: 'Service Partner Updates', desc: 'Updates from service providers' },
              { label: 'Marketing Communications', desc: 'Promotional emails and offers' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
                <div>
                  <p className="font-body font-medium text-charcoal dark:text-warm-white">{item.label}</p>
                  <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">{item.desc}</p>
                </div>
                <input type="checkbox" defaultChecked={idx < 3} className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Notification Frequency</label>
              <select className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold">
                <option>Real-time</option>
                <option>Hourly Digest</option>
                <option>Daily Digest</option>
                <option>Weekly Summary</option>
              </select>
            </div>
          </div>
        )

      case 'documents':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <button className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all">
                <FileText className="w-8 h-8 text-sage dark:text-gold mb-3" />
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Document Vault</p>
              </button>
              <button className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all">
                <CheckCircle2 className="w-8 h-8 text-sage dark:text-gold mb-3" />
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Signed Documents</p>
              </button>
              <button className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all">
                <Upload className="w-8 h-8 text-sage dark:text-gold mb-3" />
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Upload IDs</p>
              </button>
              <button className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all">
                <Activity className="w-8 h-8 text-sage dark:text-gold mb-3" />
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Legal History</p>
              </button>
            </div>
          </div>
        )

      case 'services':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <button className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all">
                <Handshake className="w-8 h-8 text-sage dark:text-gold mb-3" />
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Interior Designers</p>
              </button>
              <button className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all">
                <Info className="w-8 h-8 text-sage dark:text-gold mb-3" />
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Vastu Consultants</p>
              </button>
              <button className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all">
                <Camera className="w-8 h-8 text-sage dark:text-gold mb-3" />
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Videographers</p>
              </button>
              <button className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all">
                <CreditCard className="w-8 h-8 text-sage dark:text-gold mb-3" />
                <p className="font-body font-medium text-charcoal dark:text-warm-white">Loan Partners</p>
              </button>
            </div>
          </div>
        )

      case 'privacy':
        return (
          <div className="space-y-4">
            <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-sage dark:text-gold" />
                  <span className="font-body font-medium text-charcoal dark:text-warm-white">Change Password</span>
                </div>
                <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              </div>
            </button>
            <div className="flex items-center justify-between p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-sage dark:text-gold" />
                <span className="font-body font-medium text-charcoal dark:text-warm-white">Biometric Login</span>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold" />
            </div>
            <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-sage dark:text-gold" />
                  <span className="font-body font-medium text-charcoal dark:text-warm-white">Login Activity</span>
                </div>
                <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              </div>
            </button>
            <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-sage dark:text-gold" />
                  <span className="font-body font-medium text-charcoal dark:text-warm-white">Device Management</span>
                </div>
                <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              </div>
            </button>
            <button className="w-full px-4 py-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all text-sage dark:text-gold font-body">
              Download Personal Data
            </button>
            <button className="w-full px-4 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 transition-all text-red-600 dark:text-red-400 font-body border border-red-500/20">
              Delete Account
            </button>
          </div>
        )

      case 'payments':
        return (
          <div className="space-y-4">
            <div className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <p className="font-body font-medium text-charcoal dark:text-warm-white mb-2">Active Subscription</p>
              <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">Premium Plan - ₹999/month</p>
            </div>
            <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
              <div className="flex items-center justify-between">
                <span className="font-body font-medium text-charcoal dark:text-warm-white">Billing History</span>
                <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              </div>
            </button>
            <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
              <div className="flex items-center justify-between">
                <span className="font-body font-medium text-charcoal dark:text-warm-white">Payment Methods</span>
                <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              </div>
            </button>
            <div className="flex items-center justify-between p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <span className="font-body font-medium text-charcoal dark:text-warm-white">Auto-Renewal</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold" />
            </div>
          </div>
        )

      case 'language':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">App Language</label>
              <select className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold">
                <option>English</option>
                <option>Hindi</option>
                <option>Marathi</option>
                <option>Gujarati</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Currency</label>
              <select className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold">
                <option>₹ INR</option>
                <option>$ USD</option>
                <option>€ EUR</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Measurement Units</label>
              <select className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold">
                <option>sq ft</option>
                <option>sq m</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">Time Zone</label>
              <select className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold">
                <option>IST (India Standard Time)</option>
                <option>UTC</option>
              </select>
            </div>
          </div>
        )

      case 'help':
        return (
          <div className="space-y-4">
            {[
              { icon: BookOpen, label: 'Help Center', desc: 'Browse articles and guides' },
              { icon: HelpCircle, label: 'FAQs', desc: 'Frequently asked questions' },
              { icon: MessageSquare, label: 'Contact Support', desc: 'Get in touch with our team' },
              { icon: MessageSquare, label: 'Live Chat', desc: 'Chat with support instantly' },
              { icon: AlertCircle, label: 'Report a Problem', desc: 'Report bugs or issues' },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <button key={idx} className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-sage dark:text-gold" />
                      <div>
                        <p className="font-body font-medium text-charcoal dark:text-warm-white">{item.label}</p>
                        <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
                  </div>
                </button>
              )
            })}
            <div className="pt-4 border-t border-sage/20 dark:border-gold/20">
              <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
                <div className="flex items-center justify-between">
                  <span className="font-body font-medium text-charcoal dark:text-warm-white">Terms & Conditions</span>
                  <ExternalLink className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
                </div>
              </button>
              <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left mt-2">
                <div className="flex items-center justify-between">
                  <span className="font-body font-medium text-charcoal dark:text-warm-white">Privacy Policy</span>
                  <ExternalLink className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
                </div>
              </button>
            </div>
          </div>
        )

      case 'about':
        return (
          <div className="space-y-4">
            <div className="p-6 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
              <p className="font-body font-medium text-charcoal dark:text-warm-white mb-1">App Version</p>
              <p className="font-body text-sm text-sage-dark dark:text-gold-champagne">1.0.0</p>
            </div>
            <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
              <div className="flex items-center justify-between">
                <span className="font-body font-medium text-charcoal dark:text-warm-white">What's New</span>
                <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              </div>
            </button>
            <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
              <div className="flex items-center justify-between">
                <span className="font-body font-medium text-charcoal dark:text-warm-white">Brand Story</span>
                <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              </div>
            </button>
            <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
              <div className="flex items-center justify-between">
                <span className="font-body font-medium text-charcoal dark:text-warm-white">Team & Partners</span>
                <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              </div>
            </button>
            <button className="w-full p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20 hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left">
              <div className="flex items-center justify-between">
                <span className="font-body font-medium text-charcoal dark:text-warm-white">Careers</span>
                <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              </div>
            </button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg border border-sage/20 dark:border-gold/20 flex flex-col"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-6 border-b border-sage/10 dark:border-gold/20 bg-vintage-white/95 dark:bg-black/95 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              {activeSection && (
                <button
                  onClick={() => setActiveSection(null)}
                  className="p-2 rounded-xl hover:bg-sage/10 dark:hover:bg-gold/10 transition-all"
                >
                  <ArrowLeft className="w-5 h-5 text-sage dark:text-gold" />
                </button>
              )}
              <div>
                <h2 className="font-headline text-3xl font-bold text-charcoal dark:text-warm-white">
                  {activeSection ? sections.find(s => s.id === activeSection)?.title : 'Settings'}
                </h2>
                {!activeSection && (
                  <p className="font-body text-sm text-sage-dark dark:text-gold-champagne mt-1">
                    Manage your preferences and account
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all"
            >
              <X className="w-5 h-5 text-sage dark:text-gold" />
            </button>
          </div>

          {/* Search */}
          {!activeSection && (
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage-dark dark:text-gold-champagne" />
              <input
                type="text"
                placeholder="Search settings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
              />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {!activeSection ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSections.map((section) => {
                const Icon = section.icon
                return (
                  <motion.button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-6 rounded-2xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`p-3 rounded-xl ${isPremiumTheme ? 'bg-gold/10' : 'bg-sage/10'}`}>
                        <Icon className={`w-6 h-6 ${isPremiumTheme ? 'text-gold' : 'text-sage'}`} />
                      </div>
                      <h3 className="font-headline text-xl font-semibold text-charcoal dark:text-warm-white">
                        {section.title}
                      </h3>
                    </div>
                    <ChevronRight className="w-5 h-5 text-sage-dark dark:text-gold-champagne ml-auto" />
                  </motion.button>
                )
              })}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {renderSectionContent()}
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

