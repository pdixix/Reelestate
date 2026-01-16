'use client'

import { useState, useEffect } from 'react'
import { RoleSelection } from '@/components/RoleSelection'
import { PartnerCategorySelection } from '@/components/PartnerCategorySelection'
import { BuyerDashboard } from '@/components/dashboards/BuyerDashboard'
import { BuilderDashboard } from '@/components/dashboards/BuilderDashboard'
import { AgentDashboard } from '@/components/dashboards/AgentDashboard'
import { PartnerDashboard } from '@/components/dashboards/PartnerDashboard'
import { useUserStore } from '@/store/userStore'
import { UserRole, PartnerCategory } from '@/types/user'

export default function Home() {
  const { selectedRole, partnerCategory, setRole, setPartnerCategory } = useUserStore()
  const [showPartnerCategory, setShowPartnerCategory] = useState(false)

  // Handle role selection
  const handleRoleSelected = (role: UserRole) => {
    if (role === 'partner') {
      setShowPartnerCategory(true)
    } else {
      setShowPartnerCategory(false)
    }
  }

  // Handle partner category selection
  const handlePartnerCategorySelected = (category: PartnerCategory) => {
    setShowPartnerCategory(false)
  }

  // Show role selection if no role is selected
  if (!selectedRole) {
    return <RoleSelection onRoleSelected={handleRoleSelected} />
  }

  // Show partner category selection if partner role is selected but no category
  if (selectedRole === 'partner' && !partnerCategory) {
    return (
      <PartnerCategorySelection
        onCategorySelected={handlePartnerCategorySelected}
        onBack={() => setRole(null)}
      />
    )
  }

  // Show appropriate dashboard based on role
  switch (selectedRole) {
    case 'builder':
      return <BuilderDashboard />
    case 'agent':
      return <AgentDashboard />
    case 'buyer':
      return <BuyerDashboard />
    case 'partner':
      return <PartnerDashboard />
    default:
      return <RoleSelection onRoleSelected={handleRoleSelected} />
  }
}
