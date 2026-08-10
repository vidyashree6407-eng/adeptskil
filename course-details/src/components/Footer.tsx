import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-12 bg-gray-900 text-gray-200">
      <div className="container mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="text-xl font-semibold">Adeptskil</div>
          <div className="text-sm mt-2">Professional training for modern teams.</div>
        </div>
        <div>
          <div className="font-semibold">Courses</div>
          <ul className="mt-2 text-sm text-gray-400">
            <li>Leadership</li>
            <li>Project Management</li>
            <li>Technical Skills</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Contact</div>
          <div className="text-sm text-gray-400 mt-2">info@adeptskil.com</div>
        </div>
      </div>
      <div className="container mx-auto px-4 lg:px-8 py-4 border-t border-gray-800">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-400">Follow us</div>
          <div>
            <a href="https://www.linkedin.com/company/adeptskil-innovations/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-300 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11.75 20h-2.5v-8.5h2.5v8.5zm-1.25-9.75c-.828 0-1.5-.672-1.5-1.5s.672-1.5 1.5-1.5 1.5.672 1.5 1.5-.672 1.5-1.5 1.5zm13 9.75h-2.5v-4.25c0-1.012-.01-2.313-1.412-2.313-1.413 0-1.625 1.1-1.625 2.248v4.315h-2.5v-8.5h2.4v1.162h.034c.334-.633 1.15-1.3 2.366-1.3 2.529 0 2.995 1.665 2.995 3.829v4.809z"/>
              </svg>
              <span className="text-sm">AdeptSkil on LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
      <div className="bg-gray-800 text-gray-500 text-sm py-3">
        <div className="container mx-auto px-4 lg:px-8">© {new Date().getFullYear()} Adeptskil. All rights reserved.</div>
      </div>
    </footer>
  )
}
