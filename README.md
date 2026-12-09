# Guru Saran Satsangi Peddinti — AI/ML Portfolio

A single-page Data Science, Data Engineering, and Machine Learning portfolio designed as an editorial **"Model Card / Training Run"** dashboard. Built with React 18, Vite, JavaScript, Tailwind CSS v4, Framer Motion, and Lucide icons.

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing Content (`src/data/profile.js`)

All resume copy, project details, metrics, skills, certifications, and links live in a single data module:

- `src/data/profile.js`

Before deploying, update the marked placeholders:

1. **`src/data/profile.js`**:
   - `identity.githubUrl`: replace `TODO_GITHUB_URL`
   - `identity.linkedinUrl`: replace `TODO_LINKEDIN_URL`
   - `identity.portfolioUrl`: replace `TODO_PORTFOLIO_URL`
   - `identity.avatar`: optional; place your image at `public/avatar.jpg` and set `'/avatar.jpg'` (falls back to the `GS` monogram when unset or missing)
   - `pipeline.githubUrl` and each item's `githubUrl` in `projects.items`: replace `TODO_*_GITHUB_URL`
   - `pipeline.highlights[5]`: complete the `TODO(complete this bullet from the original resume)` note
   - `skills.groups`: adjust any skill's numeric `level` (`0`–`100`) to tune the weight-matrix heatmap
2. **`index.html`**:
   - Update `TODO_PORTFOLIO_URL`, `TODO_GITHUB_URL`, and `TODO_LINKEDIN_URL` in the Open Graph tags and JSON-LD `Person` schema
3. **Static assets in `public/`**:
   - Replace `public/resume.pdf` with your actual resume PDF
   - Add `public/og-image.png` (`1200×630`) for social link previews

## Deployment

### Netlify
The repository's `netlify.toml` runs `npm run build` and publishes Vite's `dist` directory. These settings override conflicting build settings in the Netlify UI.

### Vercel
1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Framework preset: **Vite** (`npm run build`, output directory `dist`).
4. Click **Deploy**.

### GitHub Pages
1. In `vite.config.js`, set `base: '/<your-repo-name>/'` (omit if deploying to `<username>.github.io`).
2. Build the site:
   ```bash
   npm run build
   ```
3. Publish the `dist/` folder via GitHub Actions (`actions/upload-pages-artifact` + `actions/deploy-pages`) or `gh-pages`.
