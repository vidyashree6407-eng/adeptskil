import React, { useEffect, useRef } from 'react'
import type { Course } from '../types/course'

export default function EnrollmentCard({ course }: { course: Course }) {
  const paypalClientId = import.meta.env.VITE_PAYPAL_CLIENT_ID || ''
  const paypalRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!paypalClientId) return
    if (!paypalRef.current) return

    const existing = document.getElementById('paypal-sdk') as HTMLScriptElement | null
    if (!existing) {
      const s = document.createElement('script')
      s.id = 'paypal-sdk'
      s.src = `https://www.paypal.com/sdk/js?client-id=${paypalClientId}&currency=USD`
      s.async = true
      s.onload = () => renderButtons()
      document.body.appendChild(s)
    } else {
      renderButtons()
    }

    function renderButtons() {
      // @ts-ignore
      if (!window.paypal || !paypalRef.current) return
      // clear
      paypalRef.current.innerHTML = ''
      // determine amount from price if possible
      let amount = undefined as string | undefined
      if (typeof course.price === 'string' && course.price.trim().startsWith('$')) {
        const num = course.price.replace(/[^0-9.]/g, '')
        if (num) amount = num
      }

      // @ts-ignore
      window.paypal.Buttons({
        createOrder: function (data: any, actions: any) {
          if (!amount) {
            // fallback: open contact for On Request
            window.alert('Please contact sales to purchase this course.')
            return actions.reject()
          }
          return actions.order.create({
            purchase_units: [{ amount: { value: amount } }]
          })
        },
        onApprove: function (data: any, actions: any) {
          return actions.order.capture().then(function (details: any) {
            window.alert('Transaction completed by ' + details.payer.name.given_name)
          })
        }
      }).render(paypalRef.current)
    }
  }, [paypalClientId, course.price])

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border">
      <img src={course.courseImage} alt={course.title} className="w-full h-48 object-cover" />
      <div className="p-5">
        <h3 className="text-xl font-semibold">{course.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{course.category}</p>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Price</div>
            <div className="text-2xl font-bold">{course.price}</div>
          </div>
          <div className="text-sm text-gray-500 text-right">
            <div>{course.duration}</div>
            <div className="mt-1">{course.level}</div>
          </div>
        </div>

        <div className="mt-4 text-sm space-y-1 text-gray-700">
          <div><strong>Language:</strong> {course.language}</div>
          <div><strong>Delivery:</strong> {course.delivery}</div>
          <div><strong>Certificate:</strong> {course.certificateIncluded ? 'Included' : 'Optional'}</div>
        </div>

        {paypalClientId && typeof course.price === 'string' && course.price.trim().startsWith('$') ? (
          <div className="mt-4" ref={paypalRef}></div>
        ) : (
          <button onClick={() => window.location.href = `mailto:info@adeptskil.com?subject=Enroll%20${encodeURIComponent(course.title)}`}
            className="block mt-6 w-full text-center bg-primary text-white px-4 py-3 rounded-md font-semibold">Contact to Enroll</button>
        )}

        <div className="mt-4 text-xs text-gray-400">Secure payment via PayPal. VAT may apply.</div>
      </div>
    </div>
  )
}
