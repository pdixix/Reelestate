'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Sparkles } from 'lucide-react'

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: "Hello! I'm your AI real estate assistant. I can help you find properties, answer questions, and provide recommendations. How can I assist you today?",
    },
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { role: 'user' as const, content: input }
    setMessages([...messages, userMessage])
    setInput('')

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Based on your preferences, I've found several properties that match your criteria. Would you like me to show you premium listings or standard properties?",
        "That's a great location! I can help you explore properties in that area. What's your budget range?",
        "I understand you're looking for a property with those features. Let me search our database for the best matches.",
        "For that price range, I'd recommend checking out our premium collection. Would you like to see some options?",
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setMessages((prev) => [...prev, { role: 'assistant', content: randomResponse }])
    }, 1000)
  }

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-sage dark:bg-gold text-white dark:text-black shadow-editorial-lg hover:bg-sage-dark dark:hover:bg-gold-light transition-all"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.button>
      )}

      {/* Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50 w-96 h-[500px] bg-vintage-white dark:bg-black rounded-2xl shadow-editorial-lg border border-sage/20 dark:border-gold/20 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-sage/10 dark:border-gold/20 bg-gradient-to-r from-sage/10 to-transparent dark:from-gold/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-sage dark:bg-gold">
                  <Sparkles className="w-5 h-5 text-white dark:text-black" />
                </div>
                <div>
                  <h3 className="font-editorial font-semibold text-charcoal dark:text-warm-white">
                    AI Assistant
                  </h3>
                  <p className="text-xs text-sage-dark dark:text-gold-champagne">
                    Your property guide
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:bg-vintage-cream dark:hover:bg-black transition-all"
              >
                <X className="w-5 h-5 text-charcoal dark:text-warm-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, idx) => (
                <div
                  key={idx}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-sage dark:bg-gold text-white dark:text-black'
                        : 'bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white border border-sage/20 dark:border-gold/20'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-sage/10 dark:border-gold/20">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-2 rounded-lg border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold text-sm"
                />
                <button
                  onClick={handleSend}
                  className="p-2 rounded-lg bg-sage dark:bg-gold text-white dark:text-black hover:bg-sage-dark dark:hover:bg-gold-light transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
