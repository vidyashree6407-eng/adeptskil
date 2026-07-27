import type { Course } from '../types/course'

export const courseData: Course = {
  id: 'anger-101',
  title: 'Anger Management Certificate Course',
  category: 'Personal Effectiveness',
  shortDescription: 'Practical techniques to manage anger and build emotional resilience.',
  longDescription:
    'In today’s high-pressure work environments, managing emotions effectively is essential for maintaining healthy relationships, making sound decisions, and achieving professional success. This course helps participants understand the root causes of anger and develop practical techniques to manage it effectively.',
  heroImage:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=5',
  courseImage:
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=6',
  price: 'On Request',
  duration: '1 Day (8 Training Hours)',
  level: 'All Levels',
  language: 'English',
  delivery: 'Instructor-led Training – Classroom / Live Virtual / In-house',
  certificateIncluded: true,
  paypalUrl: 'https://www.paypal.com/pay?course=anger-101',
  learners: 320,
  modules: 6,
  rating: 4.7,
  completionRate: 88,
  outcomes: [
    'Understand the causes and impact of anger',
    'Identify personal anger triggers and emotional patterns',
    'Apply techniques to manage anger effectively',
    'Use cognitive restructuring to control negative thinking',
    'Communicate assertively in challenging situations',
    'Practice relaxation techniques to reduce stress'
  ],
  whoShouldAttend: [
    'Professionals working in high-pressure environments',
    'Managers and Team Leaders',
    'Customer-facing roles',
    'HR and People Management Professionals',
    'Individuals looking to improve emotional control',
    'Corporate organisations and workshop participants'
  ],
  benefits: [
    'Practical, evidence-based techniques',
    'Interactive exercises and reflection activities',
    'Certificate of completion from AdeptSkil',
    'Tools for long-term emotional resilience'
  ],
  curriculum: [
    {
      section: 'Understanding Anger',
      lessons: [
        { title: 'Definition and Types of Anger', length: '45m' },
        { title: 'Purpose and Impact of Anger', length: '45m' },
        { title: 'Healthy vs Unhealthy Anger', length: '30m' }
      ]
    },
    {
      section: 'The Science Behind Anger',
      lessons: [
        { title: 'Brain Functions & Emotional Response', length: '45m' },
        { title: 'Fight-or-Flight and Stress Hormones', length: '45m' }
      ]
    },
    {
      section: 'Triggers, Thoughts and Behaviour',
      lessons: [
        { title: 'Identifying Triggers & Patterns', length: '45m' },
        { title: 'ABC Model & Cognitive Restructuring', length: '60m' }
      ]
    },
    {
      section: 'Self-Awareness and Control',
      lessons: [
        { title: 'Emotional Awareness Exercises', length: '45m' },
        { title: 'Relaxation Techniques (Breathing, PMR)', length: '30m' }
      ]
    },
    {
      section: 'Assertive Communication & Lifestyle',
      lessons: [
        { title: 'Assertive Communication Skills', length: '45m' },
        { title: 'Sleep, Diet, Exercise & Resilience', length: '30m' }
      ]
    },
    {
      section: 'Practical Application',
      lessons: [
        { title: 'Case Studies and Role Plays', length: '60m' },
        { title: 'Action Planning and Next Steps', length: '30m' }
      ]
    }
  ],
  trainer: {
    name: 'AdeptSkil Trainer',
    title: 'Expert Emotional Intelligence Facilitator',
    bio: 'An experienced facilitator specialising in emotional intelligence, conflict resolution and workplace wellbeing.',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3'
  },
  certificateImage:
    'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=4',
  testimonials: [
    {
      name: 'Ravi S',
      role: 'Customer Support Lead',
      quote: 'The course helped me stay calm under pressure and improved my communication with customers.',
      avatar: 'https://randomuser.me/api/portraits/men/65.jpg'
    },
    {
      name: 'Maya L',
      role: 'HR Manager',
      quote: 'Practical techniques and useful role-plays — highly applicable at work.',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg'
    }
  ],
  faqs: [
    { q: 'Do I get a certificate?', a: 'Yes. Participants receive a Course Completion Certificate from AdeptSkil on successful completion.' },
    { q: 'Is there a pre-requisite?', a: 'No formal prerequisites; basic willingness to reflect and practice is sufficient.' }
  ],
  relatedCourses: [
    { id: 'resilience-101', title: 'Building Resilience', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=400', price: 'On Request' },
    { id: 'comm-101', title: 'Assertive Communication', image: 'https://images.unsplash.com/photo-1522204505700-1a2a1c6a5a23?q=80&w=400', price: 'On Request' }
  ]
}
