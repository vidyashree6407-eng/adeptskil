import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Course } from '../types/course'

export default function Curriculum({ course }: { course: Course }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="curriculum" className="mt-6 bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold">Detailed Curriculum</h3>
      <div className="mt-4 space-y-3">
        {course.curriculum.map((section, idx) => (
          <div key={section.section} className="border rounded">
            <button
              onClick={() => setOpen(open === idx ? null : idx)}
              className="w-full text-left p-4 flex justify-between items-center bg-gray-50"
            >
              <div>
                <div className="font-semibold">{section.section}</div>
                <div className="text-sm text-gray-500">{section.lessons.length} lessons</div>
              </div>
              <div className="text-primary">{open === idx ? '−' : '+'}</div>
            </button>
            <AnimatePresence initial={false}>
              {open === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden"
                >
                  <div className="p-4">
                    {section.lessons.map((lesson) => (
                      <div key={lesson.title} className="py-2 border-b last:border-b-0">
                        <div className="flex justify-between">
                          <div className="font-medium">{lesson.title}</div>
                          <div className="text-sm text-gray-500">{lesson.length}</div>
                        </div>
                        {lesson.description && <div className="text-sm text-gray-600">{lesson.description}</div>}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}
