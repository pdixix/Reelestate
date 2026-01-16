export interface Property {
  id: string
  title: string
  location: string
  city?: string
  locality?: string
  microMarket?: string
  price: number
  type: 'premium' | 'normal'
  segment: 'premium' | 'normal' // UI segment
  bedrooms: number
  bathrooms: number
  area: number // in sqft
  images: string[]
  videos?: string[] // Video reels
  description: string
  features: string[]
  yearBuilt?: number
  listingType: 'buy' | 'rent'
  propertyType: 'apartment' | 'villa' | 'bungalow' | 'penthouse' | 'builder-floor' | 'resale'
  furnishing: 'furnished' | 'semi-furnished' | 'unfurnished'
  possession: 'ready' | 'under-construction' | 'resale'
  postedBy: 'owner' | 'agent' | 'developer'
  
  // ReelEstate Exclusive Metrics
  videoQualityVerified?: boolean
  sunlightIndex?: number // 0-100
  noiseLevelScore?: number // 0-100 (lower is better)
  vastuComplianceScore?: number // 0-100
  communityType?: 'family' | 'bachelor' | 'luxury' | 'mixed'
  viewType?: 'park' | 'city' | 'skyline' | 'sea' | 'none'
  maintenanceTransparency?: number // 0-100
  priceAuthenticityVerified?: boolean
  reelFreshness?: number // days since posted
  livabilityScore?: number // AI-generated 0-100
  
  // Social & Engagement
  likes: number
  saves: number
  shares: number
  views: number
  enquiries: number
  isLiked?: boolean
  isSaved?: boolean
  
  // Watermark Info (mandatory for reels)
  watermark: {
    brokerage?: string
    developer?: string
    agentName: string
    ownerName?: string
    verified: boolean
  }
  
  agent: {
    id: string
    name: string
    phone: string
    email: string
    profileImage?: string
    verified: boolean
    brokerage?: string
  }
  
  // Services available for this property
  availableServices?: {
    interiorDesign?: boolean
    modularKitchen?: boolean
    lighting?: boolean
    furniture?: boolean
    vastu?: boolean
  }
}

export interface PropertyFilters {
  segment: 'premium' | 'normal'
  
  // Location & Connectivity
  city?: string
  locality?: string
  microMarket?: string
  landmarkProximity?: string
  metroDistance?: number // km
  airportDistance?: number // km
  highwayAccess?: boolean
  publicTransportScore?: number // 0-100
  walkabilityScore?: number // 0-100
  
  // Price & Financial
  minPrice?: number
  maxPrice?: number
  pricePerSqft?: number
  maintenanceCost?: number
  propertyTaxEstimate?: number
  emiEstimate?: number
  negotiable?: boolean
  allInclusivePrice?: boolean
  stampDutyEstimate?: number
  registrationCostEstimate?: number
  
  // Property Structure
  propertyType?: 'apartment' | 'villa' | 'bungalow' | 'penthouse' | 'builder-floor' | 'resale'
  bedrooms?: number
  bathrooms?: number
  minCarpetArea?: number
  maxCarpetArea?: number
  minBuiltUpArea?: number
  maxBuiltUpArea?: number
  minSuperBuiltUpArea?: number
  maxSuperBuiltUpArea?: number
  floorNumber?: number
  totalFloors?: number
  cornerProperty?: boolean
  facingDirection?: 'north' | 'south' | 'east' | 'west' | 'northeast' | 'northwest' | 'southeast' | 'southwest'
  ceilingHeight?: number
  balconyCount?: number
  privateTerrace?: boolean
  servantRoom?: boolean
  storeRoom?: boolean
  
  // Environment & Comfort
  minSunlightIndex?: number // 0-100
  ventilationQuality?: 'excellent' | 'good' | 'average' | 'poor'
  maxNoiseLevel?: number // 0-100
  greenCoverNearby?: boolean
  heatRetentionScore?: number // 0-100
  rainwaterDrainage?: 'excellent' | 'good' | 'average' | 'poor'
  floodRiskZone?: boolean
  
  // Vastu & Orientation
  vastuCompliant?: 'yes' | 'partial' | 'no'
  entranceDirection?: string
  kitchenPlacement?: string
  bedroomOrientation?: string
  toiletPlacement?: string
  brahmasthanClarity?: boolean
  
  // Community & Society
  gatedSociety?: boolean
  societyAge?: number // years
  occupancyRate?: number // 0-100
  tenantFriendly?: boolean
  bachelorFriendly?: boolean
  petFriendly?: boolean
  seniorCitizenFriendly?: boolean
  childFriendly?: boolean
  communityVibe?: 'family' | 'bachelor' | 'luxury' | 'mixed'
  
  // Amenities
  parkingType?: 'open' | 'covered' | 'private'
  powerBackup?: boolean
  elevatorCount?: number
  securityType?: '24x7' | 'day-only' | 'night-only'
  cctvCoverage?: boolean
  clubhouse?: boolean
  swimmingPool?: boolean
  gym?: boolean
  sportsFacilities?: boolean
  coworkingSpace?: boolean
  evCharging?: boolean
  smartHomeFeatures?: boolean
  
  // Legal & Verification
  clearTitle?: boolean
  bankApproved?: boolean
  ocReceived?: boolean // Occupancy Certificate
  reraRegistered?: boolean
  litigationFree?: boolean
  verifiedDocuments?: boolean
  readyForRegistration?: boolean
  
  // Timeline & Availability
  possession?: 'ready' | 'under-construction' | 'resale'
  availableFromDate?: string
  immediateMoveIn?: boolean
  underConstruction?: boolean
  launchPreLaunch?: boolean
  recentlyListed?: boolean
  maxReelAge?: number // days
  
  // Reel-Based Unique Filters
  videoQualityVerified?: boolean
  fullWalkthroughAvailable?: boolean
  daylightVideo?: boolean
  uneditedVideo?: boolean
  viewFromBalconyShown?: boolean
  societyWalkthroughShown?: boolean
  realAudio?: boolean
  agentFaceShown?: boolean
  
  // AI-Powered Composite Scores
  minLivabilityScore?: number // 0-100
  minInvestmentScore?: number // 0-100
  minRentalYield?: number
  appreciationForecast?: 'high' | 'medium' | 'low'
  demandHeatIndex?: number // 0-100
  
  // Standard Filters
  listingType?: 'buy' | 'rent'
  furnishing?: 'furnished' | 'semi-furnished' | 'unfurnished'
  postedBy?: 'owner' | 'agent' | 'developer'
  minArea?: number
  maxArea?: number
  location?: string
  minVastuScore?: number
  communityType?: 'family' | 'bachelor' | 'luxury' | 'mixed'
  viewType?: 'park' | 'city' | 'skyline' | 'sea'
  minMaintenanceTransparency?: number
  priceAuthenticityVerified?: boolean
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  profileImage?: string
  bio?: string
  role: 'buyer' | 'renter' | 'owner' | 'agent' | 'developer'
  verified: boolean
  brokerage?: string
  company?: string
  savedProperties: string[]
  likedProperties: string[]
  postedProperties: string[]
}

export interface Service {
  id: string
  name: string
  type: 'interior-design' | 'modular-kitchen' | 'lighting' | 'furniture' | 'vastu' | 'legal' | 'concierge'
  segment: 'premium' | 'normal'
  description: string
  priceRange?: string
  rating: number
  verified: boolean
  provider: {
    name: string
    logo?: string
    verified: boolean
  }
}
