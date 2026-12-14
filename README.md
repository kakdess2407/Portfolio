# Satish Kakde — 3D Portfolio

A modern, responsive **3D portfolio** for **Satish Kakde — Software Engineer
(Node.js · Python · Django · REST APIs · Microservices)**, built with plain
HTML, CSS & JavaScript (Three.js for the 3D hero). No build step — deploy
anywhere, including free **GitHub Pages**.

## ✨ Features
- 🎮 **Full-page 3D voyage** — Three.js fixed background behind all content: **7 different galaxies & 3 black holes** (gold / ice-blue / violet accretion disks, photon rings, infalling matter), nebula glows and a 3D starfield. The camera flies through space as you scroll, passing a new galaxy at every section; reacts to the mouse; respects reduced-motion
- 🌙☀️ **Dark / light mode** — toggle in the navbar (persists via localStorage, no flash on load); the 3D scene adapts its colours to the white theme too
- 🃏 **3D tilt cards** with glare effect on every card (auto-disabled on touch devices)
- 📱💻 **Fully responsive** — mobile, tablet & laptop layouts, mobile hamburger menu
- ⌨️ Animated typing roles, scroll-reveal animations, animated counters & skill bars
- 🎨 Modern glassmorphism + indigo/violet/cyan gradients, dark theme
- 📧 Contact form that **actually sends email** to `satishkakde7447@gmail.com` via Web3Forms, usually in 1–2 seconds (works without a backend — see below)

## 📧 Contact form — Web3Forms (fast, no activation)

The "Send a message" form sends real email using [Web3Forms](https://web3forms.com)
(no server/backend needed, works on GitHub Pages, typically delivers in 1–2s):

1. Get a free access key at web3forms.com with `satishkakde7447@gmail.com`
   (free plan: 250 emails/month).
2. The key lives in `index.html` (hidden `access_key` field, no-JS fallback)
   and in `script.js` (AJAX payload). Access keys are public by design on
   static sites; optionally lock the key to your domain in the dashboard.
3. Every visitor message lands directly in that inbox — reply to the
   visitor's email from there. No activation step, ever.

> Why a third party? A static GitHub Pages site has no server that can send
> email, and email passwords must never be put in frontend code. Web3Forms
> relays the message securely instead. (Previously used FormSubmit, which
> measured 50–77s per submission with occasional HTTP 500s and activation
> resets — hence the switch.)

## 📄 Sections
Home · About · Skills · Experience (Logituit, A2Z InfoTech) · Projects
(Eros-Universe, Eros Now, News18) · Education · Contact

## 🚀 Host free on GitHub Pages (accessible to anyone)

1. Create a repo named **`kakdess2407.github.io`** on GitHub
   (username must match: your profile is [kakdess2407](https://github.com/kakdess2407)).
   > Or create any repo name, e.g. `portfolio`, and use option B below.
2. Push this folder's files to the repo:
   ```bash
   cd ~/Desktop/portfolio
   git init
   git add .
   git commit -m "My 3D portfolio"
   git branch -M main
   git remote add origin https://github.com/kakdess2407/kakdess2407.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**
   → Branch: `main`, Folder: `/ (root)` → Save.
4. Wait ~1 minute. Your site is live at:
   - `https://kakdess2407.github.io` (if repo named as in step 1), or
   - `https://kakdess2407.github.io/portfolio/` (if repo named `portfolio`)

### Option B — any repo name
Name the repo anything (e.g. `portfolio`), push, enable Pages the same way.
It will live at `https://kakdess2407.github.io/<repo-name>/`.
All asset paths in this project are relative, so it works either way.

## 📁 Files
| File | Purpose |
|---|---|
| `index.html` | All content (from résumé) |
| `style.css` | 3D/tilt styles, responsive breakpoints |
| `script.js` | Typing, tilt, reveal, Three.js scene, mobile nav |
| `assets/favicon.svg` | Site icon |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## ✏️ Edit your details
Open `index.html` and change the text — name, email, phone, skills,
projects are all plain HTML. No build needed: just commit & push again.

---
Made with ❤️ in Pune, Maharashtra, India · satishkakde7447@gmail.com
