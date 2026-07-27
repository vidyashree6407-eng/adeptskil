export type Course = {
  id: string
  title: string
  category: string
  shortDescription: string
  longDescription: string
  heroImage: string
  courseImage: string
  price: string
  duration: string
  level: string
  language: string
  delivery: string
  certificateIncluded: boolean
  paypalUrl: string
  learners: number
  modules: number
  rating: number
  completionRate: number
  outcomes: string[]
  whoShouldAttend: string[]
  benefits: string[]
  curriculum: Array<{ section: string; lessons: Array<{ title: string; length: string; description?: string }> }>
  trainer: { name: string; title: string; bio: string; photo: string }
  certificateImage: string
  testimonials: Array<{ name: string; role: string; quote: string; avatar?: string }>
  faqs: Array<{ q: string; a: string }>
  relatedCourses: Array<{ id: string; title: string; image: string; price: string }>
}
