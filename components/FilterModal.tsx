'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { PropertyFilters } from '@/types/property'
import { Sparkles, Home, Sun, Moon, ArrowLeft, X } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { FilterSection } from './FilterSection'
import { InfoButton } from './InfoButton'

interface FilterModalProps {
  onApply: (filters: PropertyFilters) => void
  selectedSegment: 'premium' | 'normal'
  onSegmentChange: (segment: 'premium' | 'normal') => void
  onClose?: () => void
}

export function FilterModal({ onApply, selectedSegment, onSegmentChange, onClose }: FilterModalProps) {
  const [filters, setFilters] = useState<PropertyFilters>({
    segment: selectedSegment,
  })
  const { theme, toggleTheme } = useTheme()

  const handleApply = () => {
    onApply(filters)
  }

  const updateFilter = (key: keyof PropertyFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) {
          onClose()
        }
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl mx-4 max-h-[90vh] overflow-y-auto bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg overflow-hidden border border-sage/20 dark:border-gold/20"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-8 border-b border-sage/10 dark:border-gold/20 bg-vintage-white/95 dark:bg-black/95 backdrop-blur-md">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-start gap-4 flex-1">
              {/* Back Button */}
              {onClose && (
                <button
                  onClick={onClose}
                  className="p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all border border-sage/20 dark:border-gold/20"
                  aria-label="Go back"
                  title="Back to Role Selection"
                >
                  <ArrowLeft className="w-5 h-5 text-sage dark:text-gold" />
                </button>
              )}
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all border border-sage/20 dark:border-gold/20"
                aria-label="Toggle theme"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-gold" />
                ) : (
                  <Moon className="w-5 h-5 text-sage" />
                )}
              </button>
              <div className="flex-1">
                <h2 className="text-4xl font-headline font-bold text-charcoal dark:text-warm-white mb-2">
                  Filtered for Excellence
                </h2>
                <p className="text-sage-dark dark:text-gold-champagne text-sm font-body editorial-text">
                  Discover properties that match your vision
                </p>
              </div>
            </div>
            {/* Close Button */}
            {onClose && (
              <button
                onClick={onClose}
                className="p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all"
                aria-label="Close"
                title="Close and go back"
              >
                <X className="w-5 h-5 text-sage dark:text-gold" />
              </button>
            )}
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Segment Selection */}
          <div>
            <label className="block text-sm font-body font-semibold text-charcoal dark:text-warm-white mb-4 uppercase tracking-wider">
              Property Segment
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => {
                  onSegmentChange('premium')
                  updateFilter('segment', 'premium')
                }}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  selectedSegment === 'premium'
                    ? 'border-gold bg-gold/5 dark:bg-gold/10 shadow-premium'
                    : 'border-sage/30 dark:border-gold/30 hover:border-gold/50 dark:hover:border-gold/50'
                }`}
              >
                <Sparkles className={`w-8 h-8 mb-3 ${
                  selectedSegment === 'premium'
                    ? 'text-gold'
                    : 'text-sage dark:text-gold/60'
                }`} />
                <h3 className="font-headline font-semibold text-xl text-charcoal dark:text-warm-white mb-1">
                  Premium
                </h3>
                <p className="text-sm text-sage-dark dark:text-gold-champagne font-body editorial-text">
                  Luxury & Exclusive
                </p>
              </button>
              <button
                onClick={() => {
                  onSegmentChange('normal')
                  updateFilter('segment', 'normal')
                }}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  selectedSegment === 'normal'
                    ? 'border-sage bg-sage/10 dark:bg-sage/5 shadow-editorial'
                    : 'border-sage/30 dark:border-gold/30 hover:border-sage/50 dark:hover:border-gold/50'
                }`}
              >
                <Home className={`w-8 h-8 mb-3 ${
                  selectedSegment === 'normal'
                    ? 'text-sage dark:text-sage-light'
                    : 'text-sage/60 dark:text-gold/60'
                }`} />
                <h3 className="font-headline font-semibold text-xl text-charcoal dark:text-warm-white mb-1">
                  Standard
                </h3>
                <p className="text-sm text-sage-dark dark:text-gold-champagne font-body editorial-text">
                  Quality Homes
                </p>
              </button>
            </div>
          </div>

          {/* Location & Connectivity Filters */}
          <FilterSection 
            title="Location & Connectivity"
            defaultOpen={true}
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  City
                </label>
                <input
                  type="text"
                  value={filters.city || ''}
                  onChange={(e) => updateFilter('city', e.target.value || undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  Locality
                </label>
                <input
                  type="text"
                  value={filters.locality || ''}
                  onChange={(e) => updateFilter('locality', e.target.value || undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Walkability Score
                  <InfoButton
                    title="Walkability Score"
                    explanation="How easily daily needs can be accessed on foot. Higher scores indicate better access to shops, schools, parks, and public transport within walking distance."
                    whyMatters="A high walkability score means less dependency on vehicles, better health, and lower transportation costs."
                  />
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0-100"
                  value={filters.walkabilityScore || ''}
                  onChange={(e) => updateFilter('walkabilityScore', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  Metro Distance (km)
                </label>
                <input
                  type="number"
                  placeholder="km"
                  value={filters.metroDistance || ''}
                  onChange={(e) => updateFilter('metroDistance', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
            </div>
          </FilterSection>

          {/* Price & Financial Filters */}
          <FilterSection 
            title="Price & Financial"
            defaultOpen={true}
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  Min Price
                </label>
                <input
                  type="number"
                  placeholder="₹"
                  value={filters.minPrice || ''}
                  onChange={(e) => updateFilter('minPrice', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  Max Price
                </label>
                <input
                  type="number"
                  placeholder="₹"
                  value={filters.maxPrice || ''}
                  onChange={(e) => updateFilter('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Price per sq ft
                  <InfoButton
                    title="Price per sq ft"
                    explanation="Cost divided by carpet area. This helps compare properties of different sizes on a standardized basis."
                    whyMatters="A lower price per sq ft doesn't always mean better value - consider location, amenities, and quality."
                  />
                </label>
                <input
                  type="number"
                  placeholder="₹/sqft"
                  value={filters.pricePerSqft || ''}
                  onChange={(e) => updateFilter('pricePerSqft', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  Listing Type
                </label>
                <select
                  value={filters.listingType || ''}
                  onChange={(e) => updateFilter('listingType', e.target.value as 'buy' | 'rent' | undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                >
                  <option value="">Any</option>
                  <option value="buy">Buy</option>
                  <option value="rent">Rent</option>
                </select>
              </div>
            </div>
          </FilterSection>

          {/* Property Structure Filters */}
          <FilterSection title="Property Structure">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  Property Type
                </label>
                <select
                  value={filters.propertyType || ''}
                  onChange={(e) => updateFilter('propertyType', e.target.value || undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                >
                  <option value="">Any</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                  <option value="bungalow">Bungalow</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="builder-floor">Builder Floor</option>
                  <option value="resale">Resale</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  Bedrooms
                </label>
                <select
                  value={filters.bedrooms || ''}
                  onChange={(e) => updateFilter('bedrooms', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  Bathrooms
                </label>
                <select
                  value={filters.bathrooms || ''}
                  onChange={(e) => updateFilter('bathrooms', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Min Carpet Area (sqft)
                  <InfoButton
                    title="Carpet Area"
                    explanation="The actual usable floor area within the walls of the property, excluding walls, balconies, and common areas."
                    whyMatters="Carpet area is the most accurate measure of space you'll actually use and live in."
                  />
                </label>
                <input
                  type="number"
                  placeholder="sqft"
                  value={filters.minCarpetArea || ''}
                  onChange={(e) => updateFilter('minCarpetArea', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Min Built-up Area (sqft)
                  <InfoButton
                    title="Built-up Area"
                    explanation="Carpet area plus the thickness of walls. This includes all internal walls and structural elements."
                    whyMatters="Built-up area gives you a better sense of the total space including structural elements."
                  />
                </label>
                <input
                  type="number"
                  placeholder="sqft"
                  value={filters.minBuiltUpArea || ''}
                  onChange={(e) => updateFilter('minBuiltUpArea', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Min Super Built-up Area (sqft)
                  <InfoButton
                    title="Super Built-up Area"
                    explanation="Built-up area plus common areas like corridors, lobbies, staircases, and other shared spaces, calculated proportionally."
                    whyMatters="This is often what developers quote. Understanding the difference helps you know what you're actually paying for."
                  />
                </label>
                <input
                  type="number"
                  placeholder="sqft"
                  value={filters.minSuperBuiltUpArea || ''}
                  onChange={(e) => updateFilter('minSuperBuiltUpArea', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
            </div>
          </FilterSection>

          {/* Environment & Comfort Filters */}
          <FilterSection title="Environment & Comfort">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Min Sunlight Index
                  <InfoButton
                    title="Sunlight Index"
                    explanation="Estimated daily natural light exposure based on orientation, surrounding buildings, and time of day. Higher scores mean more natural light."
                    whyMatters="Natural light affects mood, health, and energy costs. Properties with high sunlight index feel more spacious and cheerful."
                  />
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0-100"
                  value={filters.minSunlightIndex || ''}
                  onChange={(e) => updateFilter('minSunlightIndex', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Max Noise Level
                  <InfoButton
                    title="Noise Score"
                    explanation="Ambient noise from traffic, construction, and surroundings. Lower scores indicate quieter, more peaceful environments."
                    whyMatters="Noise affects sleep quality, stress levels, and overall well-being. Lower noise scores are especially important for families and home offices."
                  />
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0-100"
                  value={filters.maxNoiseLevel || ''}
                  onChange={(e) => updateFilter('maxNoiseLevel', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
            </div>
          </FilterSection>

          {/* Vastu & Orientation Filters */}
          <FilterSection title="Vastu & Orientation">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2">
                  Vastu Compliant
                </label>
                <select
                  value={filters.vastuCompliant || ''}
                  onChange={(e) => updateFilter('vastuCompliant', e.target.value as 'yes' | 'partial' | 'no' | undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                >
                  <option value="">Any</option>
                  <option value="yes">Yes</option>
                  <option value="partial">Partial</option>
                  <option value="no">No</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Min Vastu Score
                  <InfoButton
                    title="Vastu Compliance Score"
                    explanation="A comprehensive score based on traditional Vastu principles including entrance direction, room placements, and energy flow."
                    whyMatters="Many buyers consider Vastu important for harmony, prosperity, and positive energy in their homes."
                  />
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0-100"
                  value={filters.minVastuScore || ''}
                  onChange={(e) => updateFilter('minVastuScore', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Brahmasthan Clarity
                  <InfoButton
                    title="Brahmasthan"
                    explanation="The central energy zone of a home. In Vastu, this area should be open and free from heavy structures to allow positive energy flow."
                    whyMatters="A clear Brahmasthan is considered essential for maintaining positive energy and harmony throughout the home."
                  />
                </label>
                <select
                  value={filters.brahmasthanClarity ? 'yes' : filters.brahmasthanClarity === false ? 'no' : ''}
                  onChange={(e) => updateFilter('brahmasthanClarity', e.target.value === 'yes' ? true : e.target.value === 'no' ? false : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                >
                  <option value="">Any</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>
          </FilterSection>

          {/* ReelEstate Exclusive Filters */}
          <FilterSection title="ReelEstate Exclusive">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/10 dark:border-gold/10">
                <input
                  type="checkbox"
                  id="videoVerified"
                  checked={filters.videoQualityVerified || false}
                  onChange={(e) => updateFilter('videoQualityVerified', e.target.checked || undefined)}
                  className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold focus:ring-sage dark:focus:ring-gold"
                />
                <label htmlFor="videoVerified" className="text-sm font-body text-charcoal dark:text-warm-white flex items-center">
                  Video Quality Verified
                  <InfoButton
                    title="Video Quality Verified"
                    explanation="Property reels have been verified for clarity, authenticity, and completeness. Ensures you see real, unedited footage of the property."
                    whyMatters="Verified videos give you confidence that what you see is what you'll get, reducing surprises during site visits."
                  />
                </label>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-vintage-cream dark:bg-black border border-sage/10 dark:border-gold/10">
                <input
                  type="checkbox"
                  id="priceVerified"
                  checked={filters.priceAuthenticityVerified || false}
                  onChange={(e) => updateFilter('priceAuthenticityVerified', e.target.checked || undefined)}
                  className="w-5 h-5 rounded border-sage dark:border-gold text-sage dark:text-gold focus:ring-sage dark:focus:ring-gold"
                />
                <label htmlFor="priceVerified" className="text-sm font-body text-charcoal dark:text-warm-white">
                  Price Authenticity Verified
                </label>
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-charcoal dark:text-warm-white mb-2 flex items-center">
                  Min Livability Score
                  <InfoButton
                    title="Livability Score"
                    explanation="Combined score of light, noise, location, amenities, and overall quality of life factors. AI-powered comprehensive assessment."
                    whyMatters="A high livability score indicates a property that offers excellent day-to-day living experience, not just good looks."
                  />
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0-100"
                  value={filters.minLivabilityScore || ''}
                  onChange={(e) => updateFilter('minLivabilityScore', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
              </div>
            </div>
          </FilterSection>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 p-8 border-t border-sage/10 dark:border-gold/20 bg-vintage-white dark:bg-black">
          <button
            onClick={handleApply}
            className="w-full py-4 px-6 bg-sage dark:bg-gold text-white dark:text-black font-body font-medium rounded-xl hover:bg-sage-dark dark:hover:bg-gold-light transition-all shadow-editorial hover:shadow-editorial-lg"
          >
            Explore Properties
          </button>
        </div>
      </motion.div>
    </div>
  )
}
