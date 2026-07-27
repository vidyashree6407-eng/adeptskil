import React from 'react'
import type { Course } from '../types/course'

export default function Hero({ course }: { course: Course }) {
  return (
    <header className="relative bg-gradient-to-r from-primary/90 to-secondary/85 text-white">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-28 flex flex-col lg:flex-row items-center gap-8">
        <div className="lg:w-2/3">
          <p className="text-sm uppercase tracking-wider opacity-90">{course.category}</p>
          <h1 className="text-3xl lg:text-5xl font-bold mt-3">{course.title}</h1>
          <p className="mt-4 text-lg max-w-2xl">{course.shortDescription}</p>
          <p className="mt-6 max-w-2xl opacity-95">{course.longDescription}</p>
          <div className="mt-6 flex gap-3">
            <a href={course.paypalUrl} className="inline-block bg-white text-primary font-semibold px-5 py-3 rounded shadow">Enroll Now</a>
            <a href="#curriculum" className="inline-block border border-white/30 px-5 py-3 rounded">View curriculum</a>
          </div>
        </div>
        <div className="lg:w-1/3 relative">
          <img src={course.heroImage} alt={course.title} className="rounded-xl shadow-2xl w-full h-64 object-cover border-4 border-white/20" />
        </div>
      </div>
    </header>
  )
}
