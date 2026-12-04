# Project Overview
Personal portfolio for Raihan Revaldy Azura, Full-Stack Developer.
- **Primary goal:** turn visitors into job interviews and freelance leads.
- **Pages:** Home (about, skills ticker, experience, side-by-side CV preview), Projects (expandable cards), Login, Admin (protected).
- **Content is edited at runtime from `/admin`.** Text changes never need a redeploy.

# Tech Stack
- Vite + React (JSX, no TypeScript), Tailwind CSS v4 (`@tailwindcss/vite`), React Router
- Firebase: Firestore (data), Auth (email/password, single admin), Hosting
- No Firebase Storage. The CV and project images are static files in `public/`.

# Commands
- Dev server: `npm run dev`
- Lint: `npm run lint`
- Production build: `npm run build` (outputs `dist/`)
- Deploy: `npm run build && firebase deploy`
  - Firebase project: `my-awesome-porto`
  - Hosting target `portfolio` → site `revaldyazura-portfolio`
- There is no type-check script. Don't add one.

# Project Structure
```
src/
  components/<name>/<Name>.jsx + <Name>.css   navbar, footer, cvpanel, skillgroup
  pages/<name>/<Name>.jsx + <Name>.css        home, projects, login, admin
  context/AuthContext.jsx, AuthReducer.js
  firebase.js, App.jsx, main.jsx, index.css
public/
  cv.pdf
  <project-slug>/image_1.ext ... image_3.ext
```

# Data (Firestore)
- `meta/home`: name, role, bio (supports `**bold**`), cvUrl (`"/cv.pdf"`), skills (`["Category: Skill"]`), experience (`[{date, title, description}]`), photoUrl (optional)
- `meta/contact`: name, email, phone, location, github, linkedin, instagram, additionalLinks (`[{label, url}]`)
- `projects/{id}`: title, description, techStack[], images[3], githubUrl, liveUrl, order
- The CV field is `cvUrl`, not `cvPath`.
- Rules: public read, write only when authenticated.

# Design System
- **Vibe:** minimalist dark, dev-terminal feel. Avoid default AI templates.
- **Tokens** live as CSS variables on `:root` in `src/pages/home/Home.css`. Use the variables, never hardcode hex values.
  - `--bg #161616`, `--bg2 #1E1E1E`, `--bg3 #252525`, `--border #2A2A2A`
  - `--cyan #2EFFD6` (accent), `--white`, `--text #CCCCCC`, `--muted #888888`
- **Fonts:** Syne (headings), Inter (body), IBM Plex Mono (labels, tags, metadata)
- **Signature details:** section headings end with a cyan dot ("About."), skills ticker, cyan-outlined buttons.
- **Layout rules:** mobile-first, generous whitespace, transitions under 300ms, respect `prefers-reduced-motion`, accessible contrast.

# Copywriting & Voice
- **Tone:** human, direct, confident, conversational.
- **Strict bans:** no corporate buzzwords ("passionate", "synergy", "innovative solutions", "delve"). Write like a real person talking to a peer.
- **Project descriptions** should cover the problem, my specific role, and the measurable outcome. Tech goes in `techStack`.

# Coding & Workflow Rules
1. **Dependencies:** never add a new library without asking. New files are fine if they follow the folder convention (a component = `.jsx` + its own `.css` in its own folder).
2. **Styling:** Tailwind for layout and spacing, the component's own `.css` for custom styling.
3. **Content separation:** dynamic content (bio, experience, projects, contact) comes from Firestore, never hardcoded. Static UI labels and empty states can live in components.
4. **Verification:** after structural edits, run `npm run lint` and `npm run build` and fix errors.
5. **Git:** never commit or push to `main` without explicit permission.
6. **Off-limits unless asked:** `.env`, `.firebaserc`, `firebase.json`, `public/cv_raihan_revaldy_azura.pdf`, and `public/<slug>/` (managed through the admin upload).

# Known Gotchas
- JSX must be in `.jsx` files. Vite fails to parse JSX in `.js`.
- Tailwind v4: `index.css` needs `@import "tailwindcss"; @source "../src";`, and the base reset must sit inside `@layer base`, otherwise it overrides utilities like `mt-8`.
- Env vars use the `VITE_` prefix via `import.meta.env`. `.env` is gitignored.
- Admin file uploads: in dev, a Vite plugin in `vite.config.js` (`/dev-upload`) writes files into `public/`. That plugin doesn't exist in production, so files must be copied manually and redeployed.
- `RequireAuth` only checks the stored user. The real protection is Firestore rules.