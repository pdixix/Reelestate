import { create } from 'zustand'
import { Property, PropertyFilters } from '@/types/property'
import { mockProperties } from '@/data/mockProperties'

interface PropertyStore {
  filters: PropertyFilters
  setFilters: (filters: PropertyFilters) => void
  filteredProperties: Property[]
}

const filterProperties = (filters: PropertyFilters): Property[] => {
  return mockProperties.filter((property) => {
    // Segment filter
    if (property.segment !== filters.segment) return false
    
    // Price filter
    if (filters.minPrice && property.price < filters.minPrice) return false
    if (filters.maxPrice && property.price > filters.maxPrice) return false
    
    // Bedrooms filter
    if (filters.bedrooms && property.bedrooms < filters.bedrooms) return false
    
    // Bathrooms filter
    if (filters.bathrooms && property.bathrooms < filters.bathrooms) return false
    
    // Area filter
    if (filters.minArea && property.area < filters.minArea) return false
    if (filters.maxArea && property.area > filters.maxArea) return false
    
    // Location filter
    if (filters.location && 
        !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false
    }
    
    // Listing type filter
    if (filters.listingType && property.listingType !== filters.listingType) return false
    
    // Property type filter
    if (filters.propertyType && property.propertyType !== filters.propertyType) return false
    
    // Furnishing filter
    if (filters.furnishing && property.furnishing !== filters.furnishing) return false
    
    // Possession filter
    if (filters.possession && property.possession !== filters.possession) return false
    
    // Posted by filter
    if (filters.postedBy && property.postedBy !== filters.postedBy) return false
    
    // ReelEstate Exclusive Filters
    if (filters.videoQualityVerified && !property.videoQualityVerified) return false
    if (filters.priceAuthenticityVerified && !property.priceAuthenticityVerified) return false
    
    if (filters.minSunlightIndex && (property.sunlightIndex || 0) < filters.minSunlightIndex) return false
    if (filters.maxNoiseLevel && (property.noiseLevelScore || 100) > filters.maxNoiseLevel) return false
    if (filters.minVastuScore && (property.vastuComplianceScore || 0) < filters.minVastuScore) return false
    if (filters.minLivabilityScore && (property.livabilityScore || 0) < filters.minLivabilityScore) return false
    
    if (filters.communityType && property.communityType !== filters.communityType) return false
    if (filters.viewType && property.viewType !== filters.viewType) return false
    
    if (filters.minMaintenanceTransparency && (property.maintenanceTransparency || 0) < filters.minMaintenanceTransparency) return false
    
    if (filters.maxReelAge && property.reelFreshness && property.reelFreshness > filters.maxReelAge) return false
    
    return true
  })
}

export const usePropertyStore = create<PropertyStore>((set, get) => ({
  filters: {
    segment: 'premium',
  },
  setFilters: (filters) => {
    const filtered = filterProperties(filters)
    set({ filters, filteredProperties: filtered })
  },
  filteredProperties: mockProperties.filter(p => p.segment === 'premium'),
}))
