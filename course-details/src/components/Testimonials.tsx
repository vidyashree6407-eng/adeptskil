import React from 'react'

export default function Testimonials({ items }: any) {
  return (
    <section className="mt-6 bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold">Student Testimonials</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((t: any) => (
          <div key={t.name} className="p-4 border rounded bg-gray-50">
            <div className="flex items-center gap-3">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-gray-500">{t.role}</div>
              </div>
            </div>
            <blockquote className="mt-3 text-gray-700">“{t.quote}”</blockquote>
          </div>
        ))}
      </div>
    </section>
  )
}
