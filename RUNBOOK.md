# Portfolio Runbook

Step-by-step guide to install, run locally, lint, build, update content, and deploy **Akash M's Developer Portfolio** to GitHub Pages.

## 1. Prerequisites

- **Node.js** 18+ (verified on v24.14.0)
- **npm** 9+ (verified on v11.9.0)
- **Git** (for version control and GitHub Pages deployment)

> **Windows PowerShell Note:** If running `npm` shows an error like `npm.ps1 cannot be loaded because running scripts is disabled on this system`, use `npm.cmd` instead (e.g., `npm.cmd run dev`), or run commands in Command Prompt / Git Bash.

## 2. Project Overview

- **Stack:** React 19, Vite 6, Tailwind CSS v4, Framer Motion, React Icons
- **Live Site:** https://akashpg-m.github.io/Portfolio/
- **Vite Base Path:** `/Portfolio/` (configured in `vite.config.js`)
- **Key Files:**
  - `src/constants.js` — Single source of truth for education, experience, research, projects, certificates, and contact links
  - `src/pages/` — Page sections (`Home`, `About`, `Experience`, `Technologies`, `Projects`, `Certificates`, `Contact`)
  - `src/components/Navbar.jsx` — Fixed responsive navigation bar with active section tracking & dark/light theme toggle
  - `src/index.css` — Tailwind CSS v4 setup, `@custom-variant dark`, and theme color tokens
  - `public/Resume.pdf` — Resume file served by the **Download Resume** button

## 3. First-Time Setup

From the project root (`c:\Users\akash\PROJECTS\Portfolio`):

```powershell
npm.cmd install
```

*(Or `npm install` in Command Prompt / Git Bash.)*

## 4. Run Locally (Development Server)

```powershell
npm.cmd run dev
```

Vite will print a local URL (typically `http://localhost:5173/Portfolio/`). Open it in your browser. Changes hot-reload automatically.

## 5. Build, Preview & Lint

### Build for production

```powershell
npm.cmd run build
```

Outputs the production bundle to `dist/`.

### Preview the production build locally

```powershell
npm.cmd run preview
```

Open the printed URL (typically `http://localhost:4173/Portfolio/`).

### Run ESLint checks

```powershell
npm.cmd run lint
```

## 6. Deploy to GitHub Pages

Make sure your Git remote points to `https://github.com/Akashpg-M/Portfolio.git` and you have committed your changes:

```powershell
npm.cmd run deploy
```

This automatically runs `predeploy` (`npm run build`) and publishes `dist/` to the `gh-pages` branch using `gh-pages`.

> If you ever rename the repository, update **both**:
> 1. `base` in `vite.config.js`
> 2. `homepage` in `package.json`

## 7. Updating Content

| What to Update | Where |
| --- | --- |
| Bio, Education, CGPA | `src/constants.js` (`ABOUT_PARAGRAPH`, `EDUCATION`) |
| Work Experience | `src/constants.js` (`EXPERIENCE`) |
| Research Projects | `src/constants.js` (`RESEARCH`) |
| Projects & Links | `src/constants.js` (`PROJECTS`) — images are optional |
| Skills & Tech Stack | `src/pages/Technologies.jsx` (`technologies` array) |
| Certifications | `src/constants.js` (`Certificates`) — supports single `certificateLink` or multiple `links` |
| Email, Phone, Socials | `src/constants.js` (`CONTACT`) |
| Downloadable Resume | Replace `public/Resume.pdf` (keep the same filename) |

## 8. Troubleshooting

- **`npm.ps1 cannot be loaded`:** Use `npm.cmd` in PowerShell.
- **`'vite' is not recognized`:** Run `npm.cmd install` first so `node_modules` is populated.
- **404 on assets or Resume PDF:** Ensure the URL includes `/Portfolio/` (matching `base: '/Portfolio/'` in `vite.config.js`).
- **Dark mode styles not updating:** Clear `localStorage.removeItem('theme')` in browser DevTools and refresh.
