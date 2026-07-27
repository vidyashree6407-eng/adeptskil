import React from 'react'
import CoursePage from './components/CoursePage'

function getCourseFromURL(): string | null {
  try {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('course')
    if (q) return q.toString().toLowerCase().replace(/\s+/g, '-').trim()
    // fallback to hash
    const hash = window.location.hash.replace('#','').trim()
    if (hash) return hash
  } catch(e){}
  return null
}

export default function App(){
  const slug = getCourseFromURL()
  return (
    <div>
      <CoursePage slug={slug} />
      {/* Footer copied from main site to keep branding */}
      <footer style={{background:'#0f172a', color:'#c7d2fe', padding:'2rem 0', marginTop:'2rem'}}>
        <div style={{maxWidth:1100, margin:'0 auto', padding:'0 1rem'}}>
          <div style={{display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:16}}>
            <div>
              <img src="/images/Logo with full name.png" alt="Adeptskil" style={{height:40}}/>
              <p style={{marginTop:8}}>© 2025-2026 Adeptskil Innovations Private Limited</p>
            </div>
            <div style={{minWidth:200}}>
              <h4>Contact</h4>
              <p>info@adeptskil.com</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
