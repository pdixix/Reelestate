'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from './ThemeProvider'

interface ThemeToggleProps {
  className?: string
  variant?: 'default' | 'minimal'
}

export function ThemeToggle({ className = '', variant = 'default' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()

  const baseClasses = variant === 'minimal' 
    ? 'p-3 rounded-xl bg-sage/10 dark:bg-gold/10 hover:bg-sage/20 dark:hover:bg-gold/20 transition-all'
    : 'p-3 rounded-full bg-black/30 dark:bg-white/10 backdrop-blur-md hover:bg-black/50 dark:hover:bg-white/20 transition-all'

  const iconColor = variant === 'minimal'
    ? (theme === 'dark' ? 'text-gold' : 'text-sage')
    : 'text-white'

  return (
    <button
      onClick={toggleTheme}
      className={`${baseClasses} ${className}`}
      aria-label="Toggle theme"
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {theme === 'dark' ? (
        <Sun className={`w-5 h-5 ${iconColor}`} />
      ) : (
        <Moon className={`w-5 h-5 ${iconColor}`} />
      )}
    </button>
  )
}
