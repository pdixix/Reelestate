'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Property } from '@/types/property'
import { X, MessageCircle, Phone, Upload, Sparkles, Send } from 'lucide-react'

interface LegalAssistanceProps {
  property: Property
  onClose: () => void
}

export function LegalAssistance({ property, onClose }: LegalAssistanceProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'call' | 'upload' | 'explain'>('chat')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant' as const,
      content: `Hello! I'm here to help you with legal matters regarding ${property.title}. How can I assist you today?`,
    },
  ])

  const handleSendMessage = () => {
    if (!message.trim()) return
    setMessages([...messages, { role: 'user', content: message }])
    setMessage('')
    
    // Simulate response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Thank you for your question. Our legal team will review this and get back to you shortly. In the meantime, would you like me to explain any specific document or clause?',
      }])
    }, 1000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg overflow-hidden border border-sage/20 dark:border-gold/20"
      >
        <div className="sticky top-0 z-10 p-6 border-b border-sage/10 dark:border-gold/20 bg-vintage-white/95 dark:bg-black/95 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-headline font-bold text-charcoal dark:text-warm-white mb-1">
                Legal Assistance
              </h2>
              <p className="text-sage-dark dark:text-gold-champagne text-sm font-body">
                Expert legal guidance for {property.title}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-vintage-cream dark:hover:bg-black transition-all"
            >
              <X className="w-5 h-5 text-charcoal dark:text-warm-white" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            {[
              { id: 'chat', label: 'Chat with Expert', icon: MessageCircle },
              { id: 'call', label: 'Request Call', icon: Phone },
              { id: 'upload', label: 'Upload Document', icon: Upload },
              { id: 'explain', label: 'AI Explanation', icon: Sparkles },
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-body font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-sage dark:bg-gold text-white dark:text-black'
                      : 'bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white hover:bg-sage/10 dark:hover:bg-gold/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'chat' && (
            <div className="h-[500px] flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        msg.role === 'user'
                          ? 'bg-sage dark:bg-gold text-white dark:text-black'
                          : 'bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white border border-sage/20 dark:border-gold/20'
                      }`}
                    >
                      <p className="text-sm font-body leading-relaxed">{msg.content}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your question..."
                  className="flex-1 px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold"
                />
                <button
                  onClick={handleSendMessage}
                  className="p-3 rounded-xl bg-sage dark:bg-gold text-white dark:text-black hover:bg-sage-dark dark:hover:bg-gold-light transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'call' && (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full bg-sage/20 dark:bg-gold/20 flex items-center justify-center mx-auto mb-6">
                <Phone className="w-10 h-10 text-sage dark:text-gold" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white mb-2">
                Request a Call from Legal Team
              </h3>
              <p className="text-sm font-body text-sage-dark dark:text-gold-champagne mb-6 editorial-text">
                Our legal experts will call you within 30 minutes during business hours.
              </p>
              <button className="px-6 py-3 bg-sage dark:bg-gold text-white dark:text-black font-body font-medium rounded-xl hover:bg-sage-dark dark:hover:bg-gold-light transition-all">
                Request Callback
              </button>
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full bg-sage/20 dark:bg-gold/20 flex items-center justify-center mx-auto mb-6">
                <Upload className="w-10 h-10 text-sage dark:text-gold" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white mb-2">
                Upload Document for Review
              </h3>
              <p className="text-sm font-body text-sage-dark dark:text-gold-champagne mb-6 editorial-text">
                Upload any property document and our legal team will review it for you.
              </p>
              <button className="px-6 py-3 bg-sage dark:bg-gold text-white dark:text-black font-body font-medium rounded-xl hover:bg-sage-dark dark:hover:bg-gold-light transition-all">
                Choose File
              </button>
            </div>
          )}

          {activeTab === 'explain' && (
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-vintage-cream dark:bg-black border border-sage/20 dark:border-gold/20">
                <h3 className="text-lg font-headline font-semibold text-charcoal dark:text-warm-white mb-2">
                  Understand This Document
                </h3>
                <p className="text-sm font-body text-sage-dark dark:text-gold-champagne mb-4 editorial-text">
                  Upload or paste a document, and our AI will explain it in simple terms.
                </p>
                <textarea
                  placeholder="Paste document text or upload a file..."
                  className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-white dark:bg-black text-charcoal dark:text-warm-white font-body focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold min-h-[200px]"
                />
                <button className="mt-4 px-6 py-3 bg-sage dark:bg-gold text-white dark:text-black font-body font-medium rounded-xl hover:bg-sage-dark dark:hover:bg-gold-light transition-all">
                  Explain Document
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

