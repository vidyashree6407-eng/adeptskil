import React from 'react'
import type { Course } from '../types/course'

export default function Benefits({ course }: { course: Course }) {
  return (
    <section className="mt-6 bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold">Course Benefits</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        {course.benefits.map((b) => (
          <div key={b} className="p-3 border rounded bg-gray-50">{b}</div>
        ))}
      </div>
    </section>
  )
}
