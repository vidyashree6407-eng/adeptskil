import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Clock, Globe, Award, CheckCircle, Calendar } from 'lucide-react'

type Module = {
  moduleNumber: number
  title: string
  description: string
  duration: string
  learningObjectives: string[]
}

type Trainer = {
  name: string
  photo: string
  designation: string
  experience: string
  bio: string
  linkedin: string
}

type Testimonial = { name: string; photo: string; country: string; rating: number; review: string }

type Course = {
  title: string
  category: string
  description: string
  heroImage: string
  price: string
  duration: string
  level: string
  language: string
  deliveryMode: string
  certificate: string
  lastUpdated: string
  learners: number
  modules: number
  rating: number
  completionRate: string
  curriculum: Module[]
  learningOutcomes: string[]
  trainer: Trainer
  testimonials: Testimonial[]
  relatedCourses: any[]
  faq: { q: string; a: string }[]
  paypalLink: string
}

const StatCard = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="card p-4">
    <div className="text-sm text-gray-500">{label}</div>
    <div className="text-2xl font-semibold mt-2">{value}</div>
  </div>
)

export default function CoursePage({ course }: { course: Course }) {
  return (
    <div className="container">
      <div className="grid" style={{ gridTemplateColumns: '1fr 360px', gap: '2rem' }}>
        <main>
          {/* HERO */}
          <section className="mb-6">
            <div className="card p-6">
              <div className="flex gap-6 flex-col md:flex-row">
                <div style={{ flex: 1 }}>
                  <h1 className="text-3xl md:text-4xl font-extrabold">{course.title}</h1>
                  <p className="text-gray-600 mt-3">{course.description}</p>

                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2"><Clock size={16} /> {course.duration}</div>
                    <div className="flex items-center gap-2"><BookOpen size={16} /> {course.level}</div>
                    <div className="flex items-center gap-2"><Globe size={16} /> {course.language}</div>
                    <div className="flex items-center gap-2"><Award size={16} /> {course.deliveryMode}</div>
                    <div className="flex items-center gap-2"><CheckCircle size={16} /> {course.certificate}</div>
                    <div className="flex items-center gap-2"><Calendar size={16} /> Last updated {course.lastUpdated}</div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <StatCard label="Learners" value={course.learners} />
                    <StatCard label="Modules" value={course.modules} />
                    <StatCard label="Rating" value={`${course.rating} ★`} />
                    <StatCard label="Completion" value={course.completionRate} />
                  </div>
                </div>

                <aside className="sticky-cta card p-4" style={{ height: 'fit-content' }}>
                  <img src={course.heroImage} alt={course.title} className="w-full h-40 object-cover rounded-md mb-3" />
                  <div className="font-semibold">{course.title}</div>
                  <div className="text-sm text-gray-600">{course.rating} ★ • {course.duration}</div>
                  <div className="mt-2 text-sm">{course.certificate}</div>
                  <div className="mt-3 text-2xl font-bold">${course.price}</div>

                  <a href={course.paypalLink} className="inline-block mt-4 w-full text-center bg-adeptsoft text-white py-3 rounded-xl font-semibold">ENROL NOW</a>

                  <ul className="mt-3 text-sm text-gray-600">
                    <li>✔ Secure Payment</li>
                    <li>✔ Instant Confirmation</li>
                    <li>✔ Certificate Included</li>
                    <li>✔ Email Support</li>
                  </ul>
                </aside>
              </div>
            </div>
          </section>

          {/* ABOUT */}
          <section className="mb-6">
            <div className="card p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <h2 className="text-xl font-semibold">About this course</h2>
                  <p className="text-gray-700 mt-3">This course is a focused professional programme that teaches practical emotional regulation strategies, conflict de-escalation, and resilience skills tailored for busy professionals. It provides evidence-based techniques and workplace simulations to ensure participants leave with applicable skills.</p>
                  <h3 className="mt-4 font-semibold">Why it matters</h3>
                  <p className="text-gray-700 mt-2">Emotional regulation improves team dynamics, reduces costly conflicts, and enhances leadership presence—vital for organisational performance.</p>
                </div>
                <div className="flex items-center justify-center">
                  <img src="/images/illustrations/training-illustration.png" alt="Training illustration" style={{ maxWidth: 240 }} />
                </div>
              </div>
            </div>
          </section>

          {/* WHO SHOULD ATTEND */}
          <section className="mb-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Who should attend</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                {['Students','Working Professionals','Managers','Team Leaders','HR Professionals','Engineers','Entrepreneurs','Corporate Teams'].map((s)=> (
                  <div key={s} className="p-3 border rounded-lg text-center text-sm">{s}</div>
                ))}
              </div>
            </div>
          </section>

          {/* LEARNING OUTCOMES */}
          <section className="mb-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Learning Outcomes</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                {course.learningOutcomes.map((o)=> (
                  <div key={o} className="p-3 bg-gray-50 rounded-lg text-sm">✔ {o}</div>
                ))}
              </div>
            </div>
          </section>

          {/* CURRICULUM */}
          <section className="mb-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Course Curriculum</h2>
              <div className="mt-4 space-y-3">
                {course.curriculum.map((m)=> (
                  <details key={m.moduleNumber} className="p-3 border rounded-md">
                    <summary className="font-semibold">Module {m.moduleNumber}: {m.title} — <span className="text-sm text-gray-500">{m.duration}</span></summary>
                    <div className="mt-2 text-gray-700">{m.description}</div>
                    <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
                      {m.learningObjectives.map((l)=> <li key={l}>{l}</li>)}
                    </ul>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* WHY CHOOSE */}
          <section className="mb-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Why Choose Adeptskil</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                {['Instructor-Led Learning','Industry Experts','Real World Case Studies','Interactive Sessions','Downloadable Resources','Certificate of Completion','Flexible Learning','Career Focused Curriculum','Practical Exercises','Post Training Support','Modern Learning Platform','Global Standards'].map((f)=> (
                  <div key={f} className="p-3 bg-gray-50 rounded-lg text-sm">{f}</div>
                ))}
              </div>
            </div>
          </section>

          {/* BENEFITS */}
          <section className="mb-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Course Benefits</h2>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {['Improve Productivity','Enhance Leadership','Strengthen Communication','Boost Employability','Improve Workplace Performance','Develop Critical Thinking','Gain Practical Experience','Career Advancement'].map((b)=> (
                  <div key={b} className="p-3 bg-gray-50 rounded-lg text-sm">{b}</div>
                ))}
              </div>
            </div>
          </section>

          {/* CERTIFICATION */}
          <section className="mb-6">
            <div className="card p-6 text-center">
              <h2 className="text-xl font-semibold">Certification</h2>
              <p className="mt-3 text-gray-700">Receive an official Adeptskil Certificate of Completion after successfully completing the course.</p>
              <div className="mt-4 bg-white p-6 rounded-lg inline-block shadow-lg">
                <img src="/images/certificate-mockup.png" alt="Certificate mockup" style={{ width: 420, maxWidth: '90%' }} />
              </div>
            </div>
          </section>

          {/* TRAINER */}
          <section className="mb-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Trainer Profile</h2>
              <div className="flex gap-4 items-center mt-4">
                <img src={course.trainer.photo} alt={course.trainer.name} className="w-24 h-24 rounded-full object-cover" />
                <div>
                  <div className="font-semibold">{course.trainer.name}</div>
                  <div className="text-sm text-gray-600">{course.trainer.designation} • {course.trainer.experience} experience</div>
                  <p className="mt-2 text-gray-700">{course.trainer.bio}</p>
                  <a href={course.trainer.linkedin} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-blue-600">View LinkedIn</a>
                </div>
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="mb-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Student Testimonials</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {course.testimonials.map(t=> (
                  <div key={t.name} className="p-4 border rounded-md">
                    <div className="flex gap-3 items-center">
                      <img src={t.photo} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <div className="font-semibold">{t.name}</div>
                        <div className="text-sm text-gray-600">{t.country} • {t.rating} ★</div>
                      </div>
                    </div>
                    <p className="mt-3 text-gray-700">{t.review}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Frequently Asked Questions</h2>
              <div className="mt-4 space-y-3">
                {course.faq.map(f=> (
                  <details key={f.q} className="p-3 border rounded-md">
                    <summary className="font-semibold">{f.q}</summary>
                    <div className="mt-2 text-gray-700">{f.a}</div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* RELATED */}
          <section className="mb-12">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Related Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                {course.relatedCourses.map(r=> (
                  <div key={r.title} className="p-4 border rounded-md">
                    <img src={r.image} alt={r.title} className="w-full h-28 object-cover rounded-md mb-3" />
                    <div className="font-semibold">{r.title}</div>
                    <div className="text-sm text-gray-600">{r.short}</div>
                    <a href={r.link} className="mt-3 inline-block text-sm text-blue-600">View Course</a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* SIDEBAR CTA */}
        <aside>
          <div className="card p-6 sticky-cta">
            <h3 className="font-semibold">Need Training for Your Entire Team?</h3>
            <p className="text-sm text-gray-600 mt-2">We deliver customised corporate learning solutions designed to improve organisational performance and employee development.</p>
            <div className="mt-4 flex gap-2">
              <a href="contact.html" className="px-3 py-2 bg-adeptsoft text-white rounded-lg text-sm">Contact Us</a>
              <a href="contact.html" className="px-3 py-2 border rounded-lg text-sm">Corporate Training</a>
            </div>
          </div>

          {/* Final CTA */}
          <div className="card p-6 mt-6">
            <h3 className="font-semibold">Ready to Start Your Learning Journey?</h3>
            <p className="text-sm text-gray-600 mt-2">Enrol now to secure your place.</p>
            <a href={course.paypalLink} className="mt-3 inline-block w-full text-center bg-adeptsoft text-white py-3 rounded-xl font-semibold">Enrol Now</a>
            <a href="contact.html" className="mt-2 inline-block w-full text-center border py-3 rounded-xl font-semibold">Contact Us</a>
          </div>
        </aside>
      </div>
    </div>
  )
}
