import { create } from 'zustand'
import { User, UserRole, PartnerCategory } from '@/types/user'

interface UserStore {
  user: User | null
  selectedRole: UserRole | null
  partnerCategory: PartnerCategory
  setRole: (role: UserRole) => void
  setPartnerCategory: (category: PartnerCategory) => void
  setUser: (user: User) => void
  clearUser: () => void
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  selectedRole: typeof window !== 'undefined' ? (localStorage.getItem('reelestate-role') as UserRole | null) : null,
  partnerCategory: typeof window !== 'undefined' ? (localStorage.getItem('reelestate-partner-category') as PartnerCategory | null) : null,
  setRole: (role) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('reelestate-role', role)
    }
    set({ selectedRole: role })
  },
  setPartnerCategory: (category) => {
    if (typeof window !== 'undefined') {
      if (category) {
        localStorage.setItem('reelestate-partner-category', category)
      } else {
        localStorage.removeItem('reelestate-partner-category')
      }
    }
    set({ partnerCategory: category })
  },
  setUser: (user) => set({ user }),
  clearUser: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('reelestate-role')
      localStorage.removeItem('reelestate-partner-category')
    }
    set({ user: null, selectedRole: null, partnerCategory: null })
  },
}))

