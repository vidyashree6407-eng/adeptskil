import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

type Course = any

function useCourse(slug: string | null) {
  const [course, setCourse] = useState<Course | null>(null)
  useEffect(() => {
    async function load() {
      const res = await fetch('/course-page/src/data/courses.json')
      const json = await res.json()
      const found = json.courses.find((c: any) => c.slug === slug || c.id === slug)
      setCourse(found || null)
    }
    load()
  }, [slug])
  return course
}

export default function CoursePage({ slug }: { slug: string | null }) {
  const course = useCourse(slug)

  if (!course) return <div className="p-6">Course not found.</div>

  return (
    <div className="course-page-container">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.4}}>
            <div className="course-hero">
              <div>
                <div className="text-sm text-indigo-600 font-semibold">{course.shortDescription}</div>
                <h1 className="text-2xl font-bold mt-2">{course.title}</h1>
                <div className="text-sm text-gray-500 mt-1">Duration: {course.duration} • Level: {course.level} • {course.language}</div>
              </div>
              <img src={course.heroImage} alt={course.title} className="hidden md:block ml-auto rounded-lg w-48 h-32 object-cover"/>
            </div>

            <section className="mt-6">
              <h2 className="text-lg font-semibold">About the course</h2>
              <p className="mt-2 text-gray-700">{course.description}</p>
            </section>

            <section className="mt-6">
              <h3 className="font-semibold">Learning outcomes</h3>
              <ul className="list-disc pl-5 mt-2">
                {course.learningOutcomes?.map((l: string, i: number) => <li key={i}>{l}</li>)}
              </ul>
            </section>

            <section className="mt-6">
              <h3 className="font-semibold">Course curriculum</h3>
              <div className="mt-2 space-y-2">
                {course.curriculum?.map((m: any, i: number) => (
                  <details key={i} className="p-3 border rounded">
                    <summary className="font-medium">{m.title} <span className="text-sm text-gray-500">({m.duration})</span></summary>
                    <div className="mt-2 text-gray-700">Topic details and activities for this module.</div>
                  </details>
                ))}
              </div>
            </section>

            <section className="mt-6">
              <h3 className="font-semibold">Who should attend</h3>
              <ul className="list-disc pl-5 mt-2">
                {course.whoShouldAttend?.map((w: string, i: number) => <li key={i}>{w}</li>)}
              </ul>
            </section>

            <section className="mt-6">
              <h3 className="font-semibold">Trainer</h3>
              <div className="flex items-center gap-3 mt-2">
                <img src={course.trainer?.image} alt={course.trainer?.name} className="w-16 h-16 rounded-full object-cover"/>
                <div>
                  <div className="font-medium">{course.trainer?.name}</div>
                  <div className="text-gray-600 text-sm">{course.trainer?.bio}</div>
                </div>
              </div>
            </section>
          </motion.div>
        </div>

        <aside className="md:col-span-1">
          <div className="card sticky-enroll p-4 border rounded">
            <div className="font-semibold">{course.title}</div>
            <div className="text-sm text-gray-600">{course.duration} • {course.deliveryMode}</div>
            <div className="mt-3">
              <a className="inline-block w-full text-center bg-indigo-600 text-white py-2 rounded" href={course.paypalLink}>Enroll Now</a>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              <div>Rating: {course.rating} • Completion: {course.completionRate}</div>
              <div className="mt-2">Learners: {course.learners} • Modules: {course.modules}</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
