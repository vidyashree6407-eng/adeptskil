import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FAQ({ items }: any) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="mt-6 bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold">Frequently Asked Questions</h3>
      <div className="mt-4 space-y-3">
        {items.map((f: any, idx: number) => (
          <div key={f.q} className="border rounded overflow-hidden">
            <button
              onClick={() => setOpen(open === idx ? null : idx)}
              className="w-full text-left p-4 flex justify-between items-center bg-gray-50"
            >
              <div className="font-medium">{f.q}</div>
              <div className="text-primary">{open === idx ? '−' : '+'}</div>
            </button>
            <AnimatePresence>
              {open === idx && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-4">
                  <div className="text-gray-700">{f.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}
