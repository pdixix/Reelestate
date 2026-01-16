'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Property } from '@/types/property'
import { X, CheckCircle2, FileText, PenTool, Download, Share2 } from 'lucide-react'

interface ESignModalProps {
  property: Property
  onClose: () => void
}

const eSignableDocuments = [
  {
    id: 'offer-purchase',
    name: 'Offer to Purchase',
    description: 'Formal offer letter for property purchase',
    type: 'offer',
  },
  {
    id: 'mandate-form',
    name: 'Mandate Form',
    description: 'Authorization for agent representation',
    type: 'mandate',
  },
  {
    id: 'loi',
    name: 'Letter of Intent (LOI)',
    description: 'Expression of interest in the property',
    type: 'loi',
  },
  {
    id: 'booking-form',
    name: 'Booking Form',
    description: 'Property booking confirmation',
    type: 'booking',
  },
  {
    id: 'rental-offer',
    name: 'Rental Offer Letter',
    description: 'Offer letter for rental agreement',
    type: 'rental',
  },
]

export function ESignModal({ property, onClose }: ESignModalProps) {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null)
  const [signatureStep, setSignatureStep] = useState<'select' | 'preview' | 'verify' | 'sign' | 'complete'>('select')
  const [otp, setOtp] = useState('')
  const [signed, setSigned] = useState(false)

  const handleStartSigning = (docId: string) => {
    setSelectedDoc(docId)
    setSignatureStep('preview')
  }

  const handleVerify = () => {
    // Simulate OTP verification
    if (otp.length === 6) {
      setSignatureStep('sign')
    }
  }

  const handleSign = () => {
    setSigned(true)
    setSignatureStep('complete')
  }

  if (signatureStep === 'preview') {
    const doc = eSignableDocuments.find(d => d.id === selectedDoc)
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg overflow-hidden border border-sage/20 dark:border-gold/20"
        >
          <div className="sticky top-0 z-10 p-6 border-b border-sage/10 dark:border-gold/20 bg-vintage-white/95 dark:bg-black/95 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white">
                  {doc?.name}
                </h3>
                <p className="text-sm font-body text-sage-dark dark:text-gold-champagne mt-1">
                  Review document before signing
                </p>
              </div>
              <button
                onClick={() => setSignatureStep('select')}
                className="p-2 rounded-xl hover:bg-vintage-cream dark:hover:bg-black transition-all"
              >
                <X className="w-5 h-5 text-charcoal dark:text-warm-white" />
              </button>
            </div>
          </div>

          <div className="p-8">
            <div className="bg-vintage-cream dark:bg-black rounded-2xl p-8 border border-sage/20 dark:border-gold/20 mb-6">
              <div className="space-y-6 font-body text-charcoal dark:text-warm-white">
                <div>
                  <h4 className="font-headline font-semibold text-lg mb-2">Property Details</h4>
                  <p>{property.title}</p>
                  <p>{property.location}</p>
                  <p className="price font-headline text-xl mt-2">{property.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}</p>
                </div>
                <div className="border-t border-sage/20 dark:border-gold/20 pt-6">
                  <h4 className="font-headline font-semibold text-lg mb-2">Terms & Conditions</h4>
                  <p className="text-sm editorial-text">
                    This document represents a formal offer/agreement. By signing, you acknowledge that you have read and understood all terms. 
                    This is a legally binding document once signed.
                  </p>
                </div>
                <div className="border-t border-sage/20 dark:border-gold/20 pt-6">
                  <div className="bg-sage/10 dark:bg-gold/10 p-4 rounded-xl">
                    <p className="text-sm font-medium flex items-center gap-2">
                      <PenTool className="w-4 h-4" />
                      Signature required at bottom of document
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSignatureStep('verify')}
              className="w-full py-4 px-6 bg-sage dark:bg-gold text-white dark:text-black font-body font-medium rounded-xl hover:bg-sage-dark dark:hover:bg-gold-light transition-all shadow-editorial"
            >
              Proceed to Sign
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  if (signatureStep === 'verify') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md mx-4 bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg overflow-hidden border border-sage/20 dark:border-gold/20 p-8"
        >
          <h3 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white mb-4">
            Verify Your Identity
          </h3>
          <p className="text-sm font-body text-sage-dark dark:text-gold-champagne mb-6 editorial-text">
            Enter the 6-digit OTP sent to your registered mobile number for Aadhaar-based verification.
          </p>
          <input
            type="text"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            placeholder="Enter OTP"
            className="w-full px-4 py-3 rounded-xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black text-charcoal dark:text-warm-white font-body text-center text-2xl tracking-widest focus:outline-none focus:ring-2 focus:ring-sage dark:focus:ring-gold mb-6"
          />
          <div className="flex gap-3">
            <button
              onClick={() => setSignatureStep('preview')}
              className="flex-1 py-3 px-4 border border-sage/20 dark:border-gold/20 rounded-xl font-body font-medium text-charcoal dark:text-warm-white hover:bg-vintage-cream dark:hover:bg-black transition-all"
            >
              Back
            </button>
            <button
              onClick={handleVerify}
              disabled={otp.length !== 6}
              className="flex-1 py-3 px-4 bg-sage dark:bg-gold text-white dark:text-black font-body font-medium rounded-xl hover:bg-sage-dark dark:hover:bg-gold-light transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Verify
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  if (signatureStep === 'sign') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md mx-4 bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg overflow-hidden border border-sage/20 dark:border-gold/20 p-8"
        >
          <h3 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white mb-4">
            Sign Document
          </h3>
          <p className="text-sm font-body text-sage-dark dark:text-gold-champagne mb-6 editorial-text">
            Click below to apply your digital signature. This signature is legally binding and timestamped.
          </p>
          <div className="bg-vintage-cream dark:bg-black rounded-xl p-8 border-2 border-dashed border-sage/30 dark:border-gold/30 mb-6">
            <div className="text-center">
              <PenTool className="w-12 h-12 text-sage dark:text-gold mx-auto mb-4" />
              <p className="font-body text-charcoal dark:text-warm-white mb-2">Digital Signature</p>
              <p className="text-xs font-body text-sage-dark dark:text-gold-champagne">
                Timestamp: {new Date().toLocaleString()}
              </p>
            </div>
          </div>
          <button
            onClick={handleSign}
            className="w-full py-4 px-6 bg-sage dark:bg-gold text-white dark:text-black font-body font-medium rounded-xl hover:bg-sage-dark dark:hover:bg-gold-light transition-all shadow-editorial"
          >
            Sign Document
          </button>
        </motion.div>
      </div>
    )
  }

  if (signatureStep === 'complete') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md mx-4 bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg overflow-hidden border border-sage/20 dark:border-gold/20 p-8 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-sage/20 dark:bg-gold/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-sage dark:text-gold" />
          </div>
          <h3 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white mb-2">
            Document Signed Successfully
          </h3>
          <p className="text-sm font-body text-sage-dark dark:text-gold-champagne mb-6 editorial-text">
            Your signed document has been saved to your Document Vault. You can download or share it anytime.
          </p>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-4 border border-sage/20 dark:border-gold/20 rounded-xl font-body font-medium text-charcoal dark:text-warm-white hover:bg-vintage-cream dark:hover:bg-black transition-all"
            >
              Done
            </button>
            <button
              onClick={() => {/* Navigate to vault */}}
              className="flex-1 py-3 px-4 bg-sage dark:bg-gold text-white dark:text-black font-body font-medium rounded-xl hover:bg-sage-dark dark:hover:bg-gold-light transition-all"
            >
              View Vault
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto bg-vintage-white dark:bg-black rounded-3xl shadow-editorial-lg overflow-hidden border border-sage/20 dark:border-gold/20"
      >
        <div className="sticky top-0 z-10 p-8 border-b border-sage/10 dark:border-gold/20 bg-vintage-white/95 dark:bg-black/95 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-headline font-bold text-charcoal dark:text-warm-white mb-2">
                E-Sign Documents
              </h2>
              <p className="text-sage-dark dark:text-gold-champagne text-sm font-body editorial-text">
                Sign legally valid documents digitally
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-vintage-cream dark:hover:bg-black transition-all"
            >
              <X className="w-5 h-5 text-charcoal dark:text-warm-white" />
            </button>
          </div>
        </div>

        <div className="p-8">
          <div className="mb-6 p-4 rounded-xl bg-sage/5 dark:bg-gold/5 border border-sage/20 dark:border-gold/20">
            <p className="text-sm font-body text-charcoal dark:text-warm-white editorial-text">
              <strong>Note:</strong> Only documents legally valid for e-signing are available. Final sale deed registration requires physical presence at the sub-registrar office.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {eSignableDocuments.map((doc) => (
              <motion.button
                key={doc.id}
                onClick={() => handleStartSigning(doc.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-6 rounded-2xl border-2 border-sage/30 dark:border-gold/30 bg-vintage-cream dark:bg-black hover:border-sage dark:hover:border-gold hover:bg-sage/5 dark:hover:bg-gold/5 transition-all text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-sage/20 dark:bg-gold/20 flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-sage dark:text-gold" />
                </div>
                <h3 className="text-lg font-headline font-semibold text-charcoal dark:text-warm-white mb-1">
                  {doc.name}
                </h3>
                <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
                  {doc.description}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

