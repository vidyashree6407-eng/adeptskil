import React from 'react'

export default function CorporateCTA() {
  return (
    <section className="mt-8 p-6 rounded-lg bg-primary text-white">
      <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-xl font-semibold">Corporate Training</h4>
          <p className="mt-1 text-sm">Up-skill your teams with tailored training programs for measurable impact.</p>
        </div>
        <div>
          <a href="mailto:info@adeptskil.com" className="bg-white text-primary px-5 py-3 rounded font-semibold">Contact Sales</a>
        </div>
      </div>
    </section>
  )
}
