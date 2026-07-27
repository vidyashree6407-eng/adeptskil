# Adeptskil Course Details — React + TypeScript + Tailwind

A reusable, responsive Course Details page built with React, TypeScript, Tailwind CSS and Framer Motion.

Quick start

```bash
cd course-details
npm install
npm run dev
# open http://localhost:5173
```

Environment

Create a `.env` file in `course-details/` with your PayPal client id:

```
VITE_PAYPAL_CLIENT_ID=your_paypal_client_id_here
```

Notes on PayPal

- This demo uses the PayPal JS SDK client-side Buttons for checkout. For production you should implement server-side order creation and capture endpoints per PayPal recommendations.

Notes on Certificate PDF

- Click "Download Certificate (PDF)" to generate a printable PDF using `html2canvas` + `jsPDF` in the browser.

Files
- `index.html` — app entry
- `src/` — React app
- `src/data/courseData.ts` — single course data object (replace for other courses)

Notes
- The page uses Tailwind CSS configured in `tailwind.config.cjs`.
- Change the `courseData` object to render other courses dynamically.

