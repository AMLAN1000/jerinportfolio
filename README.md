# Jannatul Ferdous Jerin — Portfolio

Personal portfolio for Jannatul Ferdous Jerin, Client Relations Professional (Dhaka, Bangladesh).

React + Vite + TypeScript + Tailwind. The landing page is **prerendered to static HTML at build time** (`scripts/prerender.mjs`), so search engines and link previews (LinkedIn, WhatsApp, Facebook) see the full content. The browser then hydrates it. The build also writes `sitemap.xml`, `robots.txt` and `llms.txt`.

## Edit content
- All CV content (experience, skills, education, contact) is in `src/data/profile.ts`.
- SEO tags and JSON-LD structured data are in `index.html`. Keep them in step with the CV.
- To update the downloadable CV, replace `public/Jannatul_Ferdous_Jerin_CV.pdf` and keep the same file name.

## Run locally
```bash
npm install
npm run dev        # http://localhost:8080
npm run typecheck  # TypeScript check
npm run build      # production build into dist/ (prerendered)
npm run preview    # serve the production build
```

---

## 1. Push to GitHub

1. Sign in at https://github.com, then **New repository**.
   - Name: `jerin-portfolio`
   - Visibility: Public or Private (Vercel works with both)
   - Do **not** add a README, .gitignore or license (this project already has them).
2. In this folder, run:
   ```bash
   git init            # skip if already a git repo
   git add .
   git commit -m "Initial commit: Jerin portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/jerin-portfolio.git
   git push -u origin main
   ```
   The first time you push, Git for Windows opens a browser window for you to sign in to GitHub.

Later updates:
```bash
git add .
git commit -m "Describe the change"
git push
```
Each push to `main` redeploys the site on Vercel automatically.

## 2. Deploy on Vercel

1. Go to https://vercel.com and choose **Continue with GitHub**.
2. Select **Add New… → Project**, then **Import** the `jerin-portfolio` repository.
3. Vercel detects **Vite**. Keep these settings:
   | Setting | Value |
   |---|---|
   | Framework Preset | Vite |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` |
4. **Environment Variables**: add `VITE_SITE_URL` with your final address, e.g. `https://jannatul-ferdous-jerin.vercel.app` (no trailing slash). If you leave it out, the value in `.env` is used.
5. Click **Deploy**. About a minute later the site is live at `https://<project-name>.vercel.app`.

### After the first deploy
- **Project name / URL**: under *Settings → General* you can rename the project. Rename it to `jannatul-ferdous-jerin` to get `jannatul-ferdous-jerin.vercel.app`, the address already set in `.env`. If you use a different address, update `VITE_SITE_URL` (in Vercel and in `.env`) and redeploy so the canonical link, share image and sitemap point to it.
- **Custom domain** (optional): *Settings → Domains → Add*. Follow the DNS records Vercel shows, then set `VITE_SITE_URL` to the new domain and redeploy.
- **Analytics & Speed Insights**: the code already includes them. Switch them on from the project's *Analytics* and *Speed Insights* tabs.
- **Google Search**: add the site in [Google Search Console](https://search.google.com/search-console) and submit `https://<your-domain>/sitemap.xml`.
- **Check the share preview**: paste the URL into https://www.linkedin.com/post-inspector/ to confirm the card image shows.

### Alternative: deploy from the command line
```bash
npm i -g vercel
vercel          # first run: log in and link the project (preview deploy)
vercel --prod   # production deploy
```
# jerinportfolio
