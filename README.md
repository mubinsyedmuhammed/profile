# Mubin Syed Muhammed — AI & Machine Learning Portfolio

A static, zero-build portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, designed for direct hosting on **GitHub Pages**.

Preferred live URL: `https://mubinsyedmuhammed.github.io/`

---

## Project Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── .nojekyll
├── README.md
└── assets/
    ├── icons/
    │   ├── favicon.svg
    │   └── ms-monogram.svg
    ├── images/
    │   ├── project-healthcare.svg
    │   ├── project-resume.svg
    │   ├── project-cv.svg
    │   ├── project-house-price.svg
    │   └── project-semantic-search.svg
    └── resume.pdf          ← Add your actual resume PDF here
```

---

## Personalization Checklist (Before Publishing)

All profile details, project data, experience entries, and education details are centralized at the top of `script.js` inside `PORTFOLIO_CONFIG`.

1. **Add your Resume PDF**
   - Copy your latest AI/ML resume PDF into `assets/resume.pdf`.
   - In `script.js`, change `resumeAvailable: false` to `resumeAvailable: true`.
2. **Verify Contact & Social URLs** (`PORTFOLIO_CONFIG.profile`)
   - `email`: Currently set to `mubinsyedmuhammed8@gmail.com`.
   - `github`: Currently set to `https://github.com/mubinsyedmuhammed`.
   - `linkedin`: Currently set to `https://www.linkedin.com/in/mubin-syed-muhammed-8889772a3`.
   - `leetcode`: Currently set to `https://leetcode.com/u/Mubin123`.
3. **Add Project Links & Metrics** (`PORTFOLIO_CONFIG.projects`)
   - Add real `githubUrl` and `demoUrl` values for public repositories/demos. Any empty URL (`""`) is automatically hidden on the live site.
   - Add verified evaluation metrics in `metrics` (e.g., dataset name, RMSE, R², mAP, F1) only when measured.
4. **Update Experience Dates** (`PORTFOLIO_CONFIG.experience`)
   - Replace `"Dates — Editable in script.js"` on the **Brototype** entry with your actual dates.
   - Verify the **Datamate Infosolution** dates (`Nov 2024 – Sep 2025`) and bullets.
5. **Confirm Education** (`PORTFOLIO_CONFIG.education`)
   - Verify `Bachelor of Science in Mathematics`, `Maharaja’s College`, and `2018 – 2021`.
6. **Optional Meta Tags** (`index.html`)
   - Update `<meta property="og:url">` if hosting under a different repository URL.

---

## How to Publish on GitHub Pages

### 1. Create or Rename the Repository
1. Go to GitHub and create a new **public** repository named exactly:
   `mubinsyedmuhammed.github.io`
   *(If you already have another repository, you can rename it in **Settings → General → Repository name**.)*

### 2. Upload the Website Files
Upload the **contents** of the `portfolio/` folder directly to the root of the `main` branch (so `index.html` sits at the top level of the repository, not inside a nested `portfolio/` folder).

**Using Git (recommended):**
```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/mubinsyedmuhammed/mubinsyedmuhammed.github.io.git
git push -u origin main
```

**Or using the GitHub Web UI:**
1. Open your repository on GitHub.
2. Click **Add file → Upload files**.
3. Drag and drop `index.html`, `style.css`, `script.js`, `.nojekyll`, `README.md`, and the `assets/` folder.
4. Click **Commit changes**.

### 3. Configure GitHub Pages
1. Open **Settings → Pages** in your repository.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**.
4. Click **Save**.

### 4. Visit Your Live Site
Wait 1–2 minutes for GitHub Pages to publish. Your portfolio will be live at:
`https://mubinsyedmuhammed.github.io/`

### 5. Updating Your Portfolio Later
- To edit text, projects, or links: update `PORTFOLIO_CONFIG` in `script.js` and commit/push.
- To update your resume: replace `assets/resume.pdf` with the new file (same filename) and commit/push.
- To swap a project graphic: place the new image in `assets/images/` and update the `image` path in `script.js`.

---

## Built-in Accessibility & Performance Notes
- Zero build tools, zero npm packages, zero backend requirements.
- Semantic HTML5 with skip link, ARIA attributes, keyboard-accessible modal dialogs, and visible focus outlines.
- Scroll-reveal animations gracefully degrade — all content remains visible if JavaScript is disabled.
- Both canvas visualizations respect `prefers-reduced-motion`; the hero surface pauses automatically when offscreen or when the browser tab is hidden.
