import React from 'react'
import type { Course } from '../types/course'

export default function About({ course }: { course: Course }) {
  return (
    <section className="mt-8 bg-white p-6 rounded-lg shadow-sm border">
      <h2 className="text-2xl font-semibold">About the Course</h2>
      <p className="mt-3 text-gray-700">{course.longDescription}</p>
    </section>
  )
}
