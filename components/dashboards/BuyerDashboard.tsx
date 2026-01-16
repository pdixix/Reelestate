'use client'

import { useState } from 'react'
import { FilterModal } from '@/components/FilterModal'
import { ReelViewer } from '@/components/ReelViewer'
import { AIAssistant } from '@/components/AIAssistant'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Settings as SettingsModal } from '@/components/Settings'
import { usePropertyStore } from '@/store/propertyStore'
import { useUserStore } from '@/store/userStore'
import { Bookmark, Heart, FileText, Sparkles, ArrowLeft, Settings } from 'lucide-react'

export function BuyerDashboard() {
  const [showFilters, setShowFilters] = useState(true)
  const [selectedSegment, setSelectedSegment] = useState<'premium' | 'normal'>('premium')
  const [showSettings, setShowSettings] = useState(false)
  const { filteredProperties, setFilters } = usePropertyStore()
  const { clearUser } = useUserStore()

  const handleFiltersApply = (newFilters: any) => {
    setFilters(newFilters)
    setShowFilters(false)
  }

  const handleBackToFilters = () => {
    setShowFilters(true)
  }

  if (showFilters) {
    return (
      <>
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
          <button
            onClick={clearUser}
            className="p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all"
            title="Back to Role Selection"
          >
            <ArrowLeft className="w-5 h-5 text-sage dark:text-gold" />
          </button>
          <ThemeToggle variant="minimal" />
          <button
            onClick={() => setShowSettings(true)}
            className="p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all"
          >
            <Settings className="w-5 h-5 text-sage dark:text-gold" />
          </button>
        </div>
        <FilterModal
          onApply={handleFiltersApply}
          selectedSegment={selectedSegment}
          onSegmentChange={setSelectedSegment}
          onClose={clearUser}
        />
      </>
    )
  }

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        <button
          onClick={clearUser}
          className="p-3 rounded-xl bg-black/30 dark:bg-white/10 backdrop-blur-md hover:bg-black/50 dark:hover:bg-white/20 transition-all"
          title="Back to Role Selection"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <ThemeToggle />
        <button
          onClick={() => setShowSettings(true)}
          className="p-3 rounded-xl bg-black/30 dark:bg-white/10 backdrop-blur-md hover:bg-black/50 dark:hover:bg-white/20 transition-all"
        >
          <Settings className="w-5 h-5 text-white" />
        </button>
      </div>
      <ReelViewer
        properties={filteredProperties}
        onBackToFilters={handleBackToFilters}
        segment={selectedSegment}
      />
      <AIAssistant />
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </main>
  )
}

