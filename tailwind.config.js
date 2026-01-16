/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light Mode: Vintage Royal Aesthetic - Beige Theme
        vintage: {
          white: '#f5f0e8', // Light warm beige - main background
          ivory: '#faf7f2', // Very light cream beige - lighter surface
          cream: '#faf7f2', // Very light cream beige for cards/surfaces
        },
        sage: {
          DEFAULT: '#87a96b', // Sage Green (muted, calm, premium)
          light: '#a8c088',
          dark: '#6b8550',
          muted: '#9fb085',
        },
        bronze: {
          DEFAULT: '#cd7f32', // Soft bronze / antique gold (subtle)
          light: '#d4a574',
          dark: '#a66b28',
        },
        charcoal: {
          DEFAULT: '#2c2c2c', // Charcoal / deep green for text
          light: '#3a3a3a',
          dark: '#1a1a1a',
        },
        // Dark Mode: Black & Gold Luxury
        gold: {
          DEFAULT: '#d4af37', // Rich metallic gold
          light: '#f4d03f',
          dark: '#b8941f',
          champagne: '#f7e7ce', // Champagne gold
        },
        black: {
          DEFAULT: '#000000',
          matte: '#0a0a0a',
          charcoal: '#1a1a1a',
        },
        warm: {
          white: '#faf8f6', // Soft warm white (never pure white)
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        editorial: ['Cormorant Garamond', 'Playfair Display', 'serif'],
      },
      boxShadow: {
        'editorial': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'editorial-lg': '0 8px 30px rgba(0, 0, 0, 0.12)',
        'premium': '0 4px 20px rgba(212, 175, 55, 0.15)',
        'premium-lg': '0 8px 30px rgba(212, 175, 55, 0.25)',
      },
    },
  },
  plugins: [],
}
