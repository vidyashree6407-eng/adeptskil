import React from 'react'
import type { Course } from '../types/course'

export default function WhoAttend({ course }: { course: Course }) {
  return (
    <section className="mt-6 bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold">Who Should Attend</h3>
      <ul className="mt-3 list-disc pl-5 text-gray-700">
        {course.whoShouldAttend.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  )
}
