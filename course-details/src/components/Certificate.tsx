import React, { useRef, useState } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export default function Certificate({ course }: any) {
  const certRef = useRef<HTMLDivElement | null>(null)
  const [name, setName] = useState('Participant Name')

  const downloadPDF = async () => {
    if (!certRef.current) return
    const element = certRef.current
    const canvas = await html2canvas(element, { scale: 2 })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' })
    const imgProps = pdf.getImageProperties(imgData)
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width
    pdf.addImage(imgData, 'PNG', 0, 40, pdfWidth, pdfHeight)
    pdf.save(`${course.id}-certificate-${name.replace(/\s+/g, '_')}.pdf`)
  }

  const today = new Date().toLocaleDateString()

  return (
    <section className="mt-6 bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold">Certificate</h3>
      <div className="mt-4 flex flex-col md:flex-row items-start gap-6">
        <div className="w-full md:w-1/2">
          <div ref={certRef} className="relative bg-white border-2 border-gray-200 p-8 rounded-lg" style={{ minHeight: 420 }}>
            <img src={course.certificateImage} alt="watermark" className="absolute inset-0 w-full h-full object-cover opacity-5 rounded-lg -z-10" />

            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-primary">AdeptSkil</div>
                <div className="text-sm text-gray-500">Professional Training</div>
              </div>
              <div className="text-sm text-gray-500">Certificate ID: <span className="font-mono">{course.id.toUpperCase()}-{Math.floor(Math.random() * 90000) + 10000}</span></div>
            </div>

            <div className="mt-8 text-center">
              <div className="text-3xl font-extrabold">Certificate of Completion</div>
              <div className="mt-4 text-gray-600">This is to certify that</div>
              <div className="mt-4">
                <div className="inline-block text-2xl font-semibold px-6 py-3 border-b-2 border-primary">{name}</div>
              </div>

              <div className="mt-6 text-gray-600">has successfully completed the</div>
              <div className="mt-2 text-lg font-medium">{course.title}</div>

              <div className="mt-6 grid grid-cols-3 gap-4 text-sm text-gray-600">
                <div className="text-center">
                  <div className="font-semibold">Duration</div>
                  <div>{course.duration}</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold">Date</div>
                  <div>{today}</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold">Credits</div>
                  <div>{'8 PDC'}</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-end justify-between">
              <div className="text-center">
                <div className="h-10 border-b border-gray-400 w-40 mx-auto"></div>
                <div className="text-sm text-gray-600 mt-1">Trainer</div>
                <div className="font-medium">{course.trainer.name}</div>
              </div>
              <div className="text-center">
                <div className="h-10 border-b border-gray-400 w-40 mx-auto"></div>
                <div className="text-sm text-gray-600 mt-1">Director</div>
                <div className="font-medium">AdeptSkil</div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <p className="text-gray-700">Participants receive a professionally designed certificate upon successful completion.</p>
          <ul className="mt-3 text-sm text-gray-600 list-disc pl-5">
            <li>Verified certificate with course and trainer details</li>
            <li>Shareable on LinkedIn and professional profiles</li>
            <li>Includes course duration and professional development credits</li>
          </ul>

          <div className="mt-4">
            <label className="block text-sm text-gray-600">Recipient name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full border rounded px-3 py-2" />
          </div>

          <button onClick={downloadPDF} className="mt-4 bg-primary text-white px-4 py-2 rounded">Download Certificate (PDF)</button>
        </div>
      </div>
    </section>
  )
}
