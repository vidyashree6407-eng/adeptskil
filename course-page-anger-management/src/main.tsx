import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import CoursePage from './pages/CoursePage'
import courseData from './data/anger-management.json'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CoursePage course={courseData} />
  </React.StrictMode>
)
