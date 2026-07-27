import React from 'react'
import { courseData } from './data/courseData'
import Hero from './components/Hero'
import EnrollmentCard from './components/EnrollmentCard'
import Stats from './components/Stats'
import About from './components/About'
import Outcomes from './components/Outcomes'
import WhoAttend from './components/WhoAttend'
import Benefits from './components/Benefits'
import Curriculum from './components/Curriculum'
import WhyChoose from './components/WhyChoose'
import TrainerProfile from './components/TrainerProfile'
import Certificate from './components/Certificate'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import RelatedCourses from './components/RelatedCourses'
import CorporateCTA from './components/CorporateCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div>
      <Hero course={courseData} />
      <div className="container mx-auto px-4 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <main className="lg:col-span-2">
          <Stats course={courseData} />
          <About course={courseData} />
          <Outcomes course={courseData} />
          <WhoAttend course={courseData} />
          <Benefits course={courseData} />
          <Curriculum course={courseData} />
          <WhyChoose />
          <TrainerProfile trainer={courseData.trainer} />
          <Certificate course={courseData} />
          <Testimonials items={courseData.testimonials} />
          <FAQ items={courseData.faqs} />
          <RelatedCourses items={courseData.relatedCourses} />
          <CorporateCTA />
        </main>
        <aside className="lg:col-span-1">
          <div className="sticky top-24">
            <EnrollmentCard course={courseData} />
          </div>
        </aside>
      </div>
      <Footer />
    </div>
  )
}
