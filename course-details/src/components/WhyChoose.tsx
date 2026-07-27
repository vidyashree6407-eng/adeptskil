import React from 'react'

export default function WhyChoose() {
  return (
    <section className="mt-6 bg-gradient-to-r from-white to-gray-50 p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold">Why Choose Adeptskil</h3>
      <ul className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
        <li className="p-4 bg-white rounded shadow-sm border">
          <div className="font-semibold">Industry Experts</div>
          <div className="text-sm text-gray-600">Trainers with enterprise experience and certifications.</div>
        </li>
        <li className="p-4 bg-white rounded shadow-sm border">
          <div className="font-semibold">Practical Curriculum</div>
          <div className="text-sm text-gray-600">Templates, case studies and hands-on exercises.</div>
        </li>
        <li className="p-4 bg-white rounded shadow-sm border">
          <div className="font-semibold">Corporate Experience</div>
          <div className="text-sm text-gray-600">Proven training for teams and executives.</div>
        </li>
      </ul>
    </section>
  )
}
