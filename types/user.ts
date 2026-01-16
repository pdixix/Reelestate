export type UserRole = 'builder' | 'agent' | 'buyer' | 'partner'
export type PartnerCategory = 'legal' | 'vastu' | 'videographer' | 'loans' | null

export interface User {
  id: string
  name: string
  email: string
  phone: string
  profileImage?: string
  bio?: string
  role: UserRole
  partnerCategory?: PartnerCategory
  verified: boolean
  brokerage?: string
  company?: string
  savedProperties: string[]
  likedProperties: string[]
  postedProperties: string[]
  createdAt: string
}

