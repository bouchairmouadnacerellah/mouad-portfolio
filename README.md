# Bouchair Mouad Nacerellah — Portfolio (React + TypeScript + Vite + Framer Motion)

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Edit your content
Everything is in `src/data.ts`:
- `PROFILE.email` → replace `your.email@example.com`
- `PROJECTS[0].repo` → paste the FAHAMNI GitHub URL (empty = disabled "Source coming soon")
- `PROJECTS[x].image` → add a screenshot in `/public` (e.g. `/fahamni.png`) and set `image: "/fahamni.png"`
- Photo: replace `public/photo.jpg`

## Contact form
Without setup, the form opens the visitor's mail app (mailto) with your email.
For real delivery: create a form on formspree.io, copy `.env.example` to `.env`, set `VITE_FORMSPREE_ID`.
On Vercel add the same variable in Project Settings → Environment Variables.

## Deploy on Vercel
Push to a GitHub repo → vercel.com → Add New Project → select it → Deploy (Vite is auto-detected).

## FindUni description
FindUni is described as the campus lost-and-found platform (matches the live app). The CV PDF still says "university guidance": update it so both agree.
## CV
Replace `public/Mouad_CV.pdf` with a newer file keeping the same name.

## Updating (Windows PowerShell)
Put `deploy.ps1` in the project folder and the update zip in Downloads, then:
```
powershell -ExecutionPolicy Bypass -File .\deploy.ps1
```
It unpacks the zip over the project (keeps `.env`, `.git`, `node_modules`), runs `npm run build`, pushes to GitHub, then deploys with `vercel --prod`.
