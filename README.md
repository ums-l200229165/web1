# Rezza Fahlevi — Portfolio & Digital Journal

An editorial personal portfolio built with Next.js App Router, React, and Tailwind CSS. The site includes separate pages for Home, About, Writing, Projects, Experience, Journal, Running, and Contact.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create an optimized production build with `npm run build`, then run it with `npm run start`. Use `npm run lint` to check the application with ESLint.

## Updating portfolio content

Shared portfolio content is kept in [`app/content.js`](./app/content.js). Update the project, article, publication, skills, experience, and social-link entries there; the relevant pages render those entries automatically.

Replace or add images in `public/` and update their paths in `app/content.js`. The running page intentionally contains empty log, event, story, and gallery placeholders until personal running records and photos are ready.

The contact form uses the existing `/api/contact` endpoint. Configure its mail credentials in environment variables for deployments; do not commit credentials.

## Deployment

The project is compatible with Vercel. Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin when deploying; it is used for metadata and the sitemap.
