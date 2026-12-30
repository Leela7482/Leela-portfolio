# Leela Portfolio

A responsive portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Production build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

The Vite base path is configured for the `Leela-portfolio` repository. Push to
`main` to build and deploy the site with GitHub Actions.

1. In the GitHub repository, open **Settings** → **Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push a change to `main`, or manually run **Deploy to GitHub Pages** from the
   **Actions** tab.
4. Monitor the workflow until both the build and deployment jobs succeed.

The site will be available at
`https://Leela7482.github.io/Leela-portfolio/` after the first successful
deployment.

## Personal assets and project links

- Replace `public/profile-placeholder.svg` with your own portrait, or update the image in `src/App.tsx`.
- The downloadable text resume in `public/Leela-Lakshmi-Teja-Betha-Resume.txt` is based only on the details currently provided. Replace it with your finalized resume when ready.
- Project cards link to the supplied GitHub profile because individual repository URLs were not provided. The “View project” action opens an in-page overview.
- Contact form validation is enabled. Submitting opens a prefilled email in the visitor’s default mail application; no message is sent by this site.
- Certificate image placeholders are included in the achievements section for future replacement.
