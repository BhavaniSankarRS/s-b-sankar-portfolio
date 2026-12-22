# S B Sankar portfolio (React, Vite, TypeScript)
Requires Node 18, 20 or 22+.

    npm install
    npm run dev       # local development
    npm run build     # type check and production build into dist/
    npm run preview

## Deploy
Vercel: import the repository (preset: Vite). Netlify: build `npm run build`, publish `dist`.
Host at the domain root (a sub-path such as GitHub project pages needs Vite `base` and path changes).

## Still to configure
1. Resume opens from Google Drive (RESUME in src/data/content.ts). Keep sharing set to anyone with the link.
2. Replace YOUR-DOMAIN in robots.txt and sitemap.xml; make og:image and twitter:image absolute URLs.
3. Add the Drisya Raksha repository (8th argument in content.ts) once public.
4. Add certificate URLs and project screenshots or live demos.
5. Contact form: omitted until an email service is chosen.
