# Pritismita Nayak — React Portfolio

A responsive, dark developer portfolio built with React, Vite, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Personalize before publishing

Search in `src/App.jsx` for `const profile` and update:
- `email`
- `github`
- `linkedin` if your profile URL changes
- `resume` if you use a different PDF filename

Add your resume PDF to `public/Pritismita-Nayak-Resume.pdf`.

Review the experience dates and project descriptions carefully. Keep confidential employer/client details, screenshots, source code and data out of the public portfolio unless you have permission to share them. Add real project URLs only when they are public and safe to disclose.

## Deploy

You can deploy the `dist/` folder to Vercel, Netlify, or any static hosting provider. For Vercel, import the project repository and use:
- Build command: `npm run build`
- Output directory: `dist`
