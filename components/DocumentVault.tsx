'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, FileText, Download, Share2, Calendar, CheckCircle2 } from 'lucide-react'

interface DocumentVaultProps {
  onClose: () => void
}

interface Document {
  id: string
  name: string
  type: string
  signedDate: string
  propertyTitle: string
  status: 'signed' | 'pending' | 'draft'
}

const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Offer to Purchase - Bandra West',
    type: 'Offer Letter',
    signedDate: '2024-01-01',
    propertyTitle: 'Luxury Penthouse with Panoramic Views',
    status: 'signed',
  },
  {
    id: '2',
    name: 'Mandate Form',
    type: 'Authorization',
    signedDate: '2024-01-01',
    propertyTitle: 'Luxury Penthouse with Panoramic Views',
    status: 'signed',
  },
]

export function DocumentVault({ onClose }: DocumentVaultProps) {
  const [documents] = useState<Document[]>(mockDocuments)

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
                Document Vault
              </h2>
              <p className="text-sage-dark dark:text-gold-champagne text-sm font-body editorial-text">
                All your signed documents and legal files in one secure place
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
          {documents.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full bg-sage/20 dark:bg-gold/20 flex items-center justify-center mx-auto mb-6">
                <FileText className="w-10 h-10 text-sage dark:text-gold" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-charcoal dark:text-warm-white mb-2">
                No Documents Yet
              </h3>
              <p className="text-sm font-body text-sage-dark dark:text-gold-champagne editorial-text">
                Your signed documents will appear here once you complete e-signing.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {documents.map((doc) => (
                <motion.div
                  key={doc.id}
                  whileHover={{ scale: 1.01 }}
                  className="p-6 rounded-2xl border border-sage/20 dark:border-gold/20 bg-vintage-cream dark:bg-black hover:border-sage dark:hover:border-gold transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-sage/20 dark:bg-gold/20 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-sage dark:text-gold" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-headline font-semibold text-charcoal dark:text-warm-white">
                            {doc.name}
                          </h3>
                          {doc.status === 'signed' && (
                            <CheckCircle2 className="w-5 h-5 text-sage dark:text-gold" />
                          )}
                        </div>
                        <p className="text-sm font-body text-sage-dark dark:text-gold-champagne mb-2">
                          {doc.type} • {doc.propertyTitle}
                        </p>
                        <div className="flex items-center gap-2 text-xs font-body text-sage-dark dark:text-gold-champagne">
                          <Calendar className="w-3 h-3" />
                          <span>Signed on {new Date(doc.signedDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-xl hover:bg-sage/10 dark:hover:bg-gold/10 transition-all">
                        <Download className="w-5 h-5 text-sage dark:text-gold" />
                      </button>
                      <button className="p-2 rounded-xl hover:bg-sage/10 dark:hover:bg-gold/10 transition-all">
                        <Share2 className="w-5 h-5 text-sage dark:text-gold" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

