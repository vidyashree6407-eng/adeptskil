import React from 'react'
import type { Course } from '../types/course'

export default function Outcomes({ course }: { course: Course }) {
  return (
    <section className="mt-6 bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold">Learning Outcomes</h3>
      <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
        {course.outcomes.map((o) => (
          <li key={o} className="flex items-start gap-3">
            <span className="text-primary font-bold">✓</span>
            <span className="text-gray-700">{o}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
