import React from 'react'

export default function RelatedCourses({ items }: any) {
  return (
    <section className="mt-6 bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold">Related Courses</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((c: any) => (
          <a key={c.id} href={`#${c.id}`} className="block p-3 border rounded flex gap-3 items-center hover:shadow">
            <img src={c.image} alt={c.title} className="w-20 h-12 object-cover rounded" />
            <div>
              <div className="font-medium">{c.title}</div>
              <div className="text-sm text-gray-500">{c.price}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
