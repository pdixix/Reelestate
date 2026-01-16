# ReelEstate - Premium Real Estate App

A premium real estate application featuring an Instagram Reels-style interface for browsing properties. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎬 **Reel-Style Interface**: Swipe through properties in a vertical reel format
- 🎨 **Premium Design**: Elegant black & gold theme for dark mode, white & old money colors for light mode
- 💎 **Two Segments**: 
  - Premium/Opulent properties for luxury buyers
  - Standard properties for general public
- 🔍 **Advanced Filters**: Filter by price, bedrooms, bathrooms, location, and more
- 🤖 **AI Assistant**: Non-intrusive AI assistant to help guide property searches
- 🌓 **Theme Toggle**: Switch between dark and light modes
- 📱 **Responsive**: Optimized for mobile and desktop experiences

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Zustand** - State management
- **Lucide React** - Icons

## Project Structure

```
reelestate/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AIAssistant.tsx
│   ├── FilterModal.tsx
│   ├── ReelViewer.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
├── data/
│   └── mockProperties.ts
├── store/
│   └── propertyStore.ts
└── types/
    └── property.ts
```

## Usage

1. **Select Segment**: Choose between Premium or Standard properties
2. **Apply Filters**: Set your preferences (price, bedrooms, bathrooms, location)
3. **Browse Properties**: Swipe up/down to navigate through properties
4. **Interact**: Like properties, share them, or contact agents
5. **AI Assistant**: Click the chat button to get AI-powered recommendations

## Theme Colors

### Dark Mode
- Background: Black (#000000)
- Accent: Golden (#d4af37)
- Text: White

### Light Mode
- Background: White (#ffffff)
- Accent: Old Money Brown (#8b7355)
- Text: Dark Gray

## Build

```bash
npm run build
```

## License

MIT


