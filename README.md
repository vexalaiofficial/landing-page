# AI Tools for Freelancers - Waitlist Landing Page

Beautiful, simple email capture page built with Next.js.

## Quick Start

```bash
cd landing-page
npm install
npm run dev
```

Visit http://localhost:3000

## Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Deploy!

```bash
npx vercel
```

## Features

- Hero section with compelling headline
- Email capture form
- Emails stored in localStorage (demo) or JSON file
- Responsive, beautiful design
- Dark mode aesthetic

## Email Storage

Currently uses localStorage. To switch to JSON file storage:

1. Create a simple API route in `/pages/api/subscribe.js`
2. Update the form handler to POST to your endpoint

## Tech Stack

- Next.js 14 (App Router)
- React
- CSS Modules
- Vercel-ready
