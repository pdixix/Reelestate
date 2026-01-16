'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Property } from '@/types/property'
import { 
  ArrowLeft, Heart, Share2, Phone, Mail, MapPin, Bed, Bath, Square, 
  Bookmark, MessageCircle, CheckCircle2, Star, Sun, Volume2, Eye
} from 'lucide-react'
import { NextSteps } from './NextSteps'

interface ReelViewerProps {
  properties: Property[]
  onBackToFilters: () => void
  segment: 'premium' | 'normal'
}

export function ReelViewer({ properties, onBackToFilters, segment }: ReelViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [mediaIndex, setMediaIndex] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [showNextSteps, setShowNextSteps] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const currentProperty = properties[currentIndex]

  useEffect(() => {
    setMediaIndex(0)
    setIsLiked(currentProperty?.isLiked || false)
    setIsSaved(currentProperty?.isSaved || false)
    setIsPlaying(true)
  }, [currentIndex, currentProperty])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault()
        setCurrentIndex((prev) => Math.min(prev + 1, properties.length - 1))
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault()
        setCurrentIndex((prev) => Math.max(prev - 1, 0))
      } else if (e.key === ' ') {
        e.preventDefault()
        if (videoRef.current) {
          if (isPlaying) {
            videoRef.current.pause()
            setIsPlaying(false)
          } else {
            videoRef.current.play()
            setIsPlaying(true)
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [properties.length, isPlaying])

  const handleSwipe = (direction: 'up' | 'down') => {
    if (direction === 'up' && currentIndex < properties.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else if (direction === 'down' && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleLike = () => {
    const newLikedState = !isLiked
    setIsLiked(newLikedState)
    // Show Next Steps when user likes a property
    if (newLikedState) {
      setShowNextSteps(true)
    }
  }

  const handleSave = () => {
    const newSavedState = !isSaved
    setIsSaved(newSavedState)
    // Show Next Steps when user saves a property
    if (newSavedState) {
      setShowNextSteps(true)
    }
  }

  if (!currentProperty) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-vintage-white dark:bg-black">
        <div className="text-center">
          <p className="text-sage-dark dark:text-gold-champagne text-lg mb-4">
            No properties found
          </p>
          <button
            onClick={onBackToFilters}
            className="px-6 py-3 bg-sage dark:bg-gold text-white dark:text-black rounded-lg font-semibold"
          >
            Adjust Filters
          </button>
        </div>
      </div>
    )
  }

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `₹${(price / 1000000).toFixed(1)}Cr`
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`
    }
    return `₹${(price / 1000).toFixed(0)}K`
  }

  // Get media (video first, then images)
  const mediaItems = currentProperty.videos && currentProperty.videos.length > 0
    ? currentProperty.videos
    : currentProperty.images

  const currentMedia = mediaItems[mediaIndex]
  const isVideo = currentProperty.videos && currentProperty.videos.length > 0 && mediaIndex < currentProperty.videos.length

  if (showNextSteps && currentProperty) {
    return <NextSteps property={currentProperty} onClose={() => setShowNextSteps(false)} />
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-vintage-white dark:bg-black">
      {/* Back Button */}
      <button
        onClick={onBackToFilters}
        className="absolute top-6 left-6 z-50 p-3 rounded-full bg-black/30 dark:bg-white/10 backdrop-blur-md hover:bg-black/50 dark:hover:bg-white/20 transition-all"
      >
        <ArrowLeft className="w-5 h-5 text-white" />
      </button>

      {/* Property Counter */}
      <div className="absolute top-6 right-6 z-50 px-4 py-2 rounded-full bg-black/30 dark:bg-white/10 backdrop-blur-md">
        <span className="text-white text-sm font-medium">
          {currentIndex + 1} / {properties.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentProperty.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="h-full w-full"
        >
          {/* Media Container */}
          <div className="relative h-full w-full">
            {isVideo ? (
              <video
                ref={videoRef}
                src={currentMedia}
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                loop
                muted={!isPlaying}
                playsInline
              />
            ) : (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${currentMedia})` }}
              />
            )}
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent" />

            {/* Watermark (Mandatory Bottom Watermark) */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/60 backdrop-blur-sm border-t border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {currentProperty.watermark.brokerage && (
                    <span className="text-white/90 text-sm font-medium">
                      {currentProperty.watermark.brokerage}
                    </span>
                  )}
                  {currentProperty.watermark.developer && (
                    <span className="text-white/90 text-sm font-medium">
                      {currentProperty.watermark.developer}
                    </span>
                  )}
                  <span className="text-white/80 text-sm">
                    {currentProperty.watermark.agentName}
                  </span>
                  {currentProperty.watermark.verified && (
                    <CheckCircle2 className="w-4 h-4 text-gold" />
                  )}
                </div>
                {currentProperty.watermark.ownerName && (
                  <span className="text-white/70 text-xs">
                    Owner: {currentProperty.watermark.ownerName}
                  </span>
                )}
              </div>
            </div>

            {/* Content Overlay */}
            <div className="absolute bottom-20 left-0 right-0 p-6 pb-24 z-20">
              {/* Property Info */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-headline font-bold text-white">
                  {currentProperty.title}
                </h1>
                  {currentProperty.agent.verified && (
                    <CheckCircle2 className="w-6 h-6 text-gold" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-white/90 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{currentProperty.location}</span>
                </div>
                <div className="flex items-center gap-6 mb-4">
                  <div className="flex items-center gap-2 text-white/90">
                    <Bed className="w-5 h-5" />
                    <span>{currentProperty.bedrooms} BHK</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Bath className="w-5 h-5" />
                    <span>{currentProperty.bathrooms}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Square className="w-5 h-5" />
                    <span>{currentProperty.area.toLocaleString()} sqft</span>
                  </div>
                </div>
                <div className="text-4xl font-headline font-bold text-gold mb-4 price">
                  {formatPrice(currentProperty.price)}
                  {currentProperty.listingType === 'rent' && <span className="text-2xl font-headline">/month</span>}
                </div>
                
                {/* ReelEstate Exclusive Metrics */}
                {(currentProperty.sunlightIndex || currentProperty.vastuComplianceScore || currentProperty.livabilityScore) && (
                  <div className="flex flex-wrap gap-3 mb-4">
                    {currentProperty.sunlightIndex !== undefined && (
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md">
                        <Sun className="w-4 h-4 text-gold" />
                        <span className="text-white text-xs">Sunlight: {currentProperty.sunlightIndex}%</span>
                      </div>
                    )}
                    {currentProperty.vastuComplianceScore !== undefined && (
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md">
                        <Star className="w-4 h-4 text-gold" />
                        <span className="text-white text-xs">Vastu: {currentProperty.vastuComplianceScore}%</span>
                      </div>
                    )}
                    {currentProperty.livabilityScore !== undefined && (
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md">
                        <Eye className="w-4 h-4 text-gold" />
                        <span className="text-white text-xs">Livability: {currentProperty.livabilityScore}%</span>
                      </div>
                    )}
                  </div>
                )}

                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  {currentProperty.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentProperty.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-white/10 dark:bg-gold/20 backdrop-blur-md text-white text-xs font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Agent Info */}
              <div className="border-t border-white/20 pt-4 mb-6">
                <p className="text-white/70 text-sm mb-2">Contact Agent</p>
                <div className="flex items-center gap-3 mb-3">
                  {currentProperty.agent.profileImage && (
                    <img 
                      src={currentProperty.agent.profileImage} 
                      alt={currentProperty.agent.name}
                      className="w-10 h-10 rounded-full"
                    />
                  )}
                  <div>
                    <p className="text-white font-semibold">{currentProperty.agent.name}</p>
                    {currentProperty.agent.brokerage && (
                      <p className="text-white/70 text-xs">{currentProperty.agent.brokerage}</p>
                    )}
                  </div>
                  {currentProperty.agent.verified && (
                    <CheckCircle2 className="w-5 h-5 text-gold" />
                  )}
                </div>
                <div className="flex gap-3">
                  <a
                    href={`tel:${currentProperty.agent.phone}`}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gold text-black font-medium hover:bg-gold-light transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call</span>
                  </a>
                  <a
                    href={`mailto:${currentProperty.agent.email}`}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md text-white font-medium hover:bg-white/20 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </a>
                  <button 
                    onClick={() => setShowNextSteps(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md text-white font-medium hover:bg-white/20 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire</span>
                  </button>
                  <button 
                    onClick={() => setShowNextSteps(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gold text-black font-medium hover:bg-gold-light transition-all"
                  >
                    <span>Next Steps</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Social Action Buttons */}
            <div className="absolute right-6 bottom-32 z-30 flex flex-col gap-4">
              <button
                onClick={handleLike}
                className="flex flex-col items-center gap-1 p-4 rounded-full bg-black/30 backdrop-blur-md hover:bg-black/50 transition-all"
              >
                <Heart
                  className={`w-6 h-6 ${
                    isLiked ? 'fill-red-500 text-red-500' : 'text-white'
                  }`}
                />
                <span className="text-white text-xs">{currentProperty.likes || 0}</span>
              </button>
              <button
                onClick={handleSave}
                className="flex flex-col items-center gap-1 p-4 rounded-full bg-black/30 backdrop-blur-md hover:bg-black/50 transition-all"
              >
                <Bookmark
                  className={`w-6 h-6 ${
                    isSaved ? 'fill-gold text-gold' : 'text-white'
                  }`}
                />
                <span className="text-white text-xs">{currentProperty.saves || 0}</span>
              </button>
              <button className="flex flex-col items-center gap-1 p-4 rounded-full bg-black/30 backdrop-blur-md hover:bg-black/50 transition-all">
                <Share2 className="w-6 h-6 text-white" />
                <span className="text-white text-xs">{currentProperty.shares || 0}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Swipe Instructions */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30">
        <p className="text-white/60 text-xs text-center">
          Swipe up for next • Swipe down for previous
        </p>
      </div>

      {/* Swipe Detection */}
      <div
        className="absolute inset-0 z-10"
        onTouchStart={(e) => {
          const touch = e.touches[0]
          const startY = touch.clientY
          
          const handleTouchEnd = (e: TouchEvent) => {
            const touch = e.changedTouches[0]
            const endY = touch.clientY
            const diff = startY - endY
            
            if (Math.abs(diff) > 50) {
              if (diff > 0) {
                handleSwipe('up')
              } else {
                handleSwipe('down')
              }
            }
            
            document.removeEventListener('touchend', handleTouchEnd)
          }
          
          document.addEventListener('touchend', handleTouchEnd)
        }}
      />
    </div>
  )
}
