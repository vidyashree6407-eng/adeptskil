import React from 'react'
import type { Course } from '../types/course'

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-gray-500 mt-1">{label}</div>
    </div>
  )
}

export default function Stats({ course }: { course: Course }) {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
      <Stat label="Learners" value={course.learners.toLocaleString()} />
      <Stat label="Modules" value={course.modules} />
      <Stat label="Rating" value={`${course.rating} / 5`} />
      <Stat label="Completion Rate" value={`${course.completionRate}%`} />
    </section>
  )
}
