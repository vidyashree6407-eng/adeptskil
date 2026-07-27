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
      <div className="bg-gray-800 text-gray-500 text-sm py-3">
        <div className="container mx-auto px-4 lg:px-8">© {new Date().getFullYear()} Adeptskil. All rights reserved.</div>
      </div>
    </footer>
  )
}
