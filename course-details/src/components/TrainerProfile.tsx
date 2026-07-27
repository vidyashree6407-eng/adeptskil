import React from 'react'

export default function TrainerProfile({ trainer }: any) {
  return (
    <section className="mt-6 bg-white p-6 rounded-lg shadow-sm border flex gap-6 items-center">
      <img src={trainer.photo} alt={trainer.name} className="w-28 h-28 rounded-full object-cover" />
      <div>
        <div className="text-lg font-semibold">{trainer.name}</div>
        <div className="text-sm text-gray-500">{trainer.title}</div>
        <p className="mt-2 text-gray-700">{trainer.bio}</p>
      </div>
    </section>
  )
}
