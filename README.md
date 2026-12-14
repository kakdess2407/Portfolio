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
- 📧 Contact form that **actually sends email** to `satishkakde7447@gmail.com` via FormSubmit (works without a backend — see below)

## 📧 Contact form — one-time activation (important!)

The "Send a message" form sends real email using [FormSubmit](https://formsubmit.co)
(no server/backend needed, works on GitHub Pages):

1. Deploy the site (or just open `index.html` locally).
2. Fill the form with your own test message and click **Send Message**.
3. FormSubmit sends a **one-time activation email** to
   `satishkakde7447@gmail.com` — open it and click **Activate**.
4. Done ✅ — from then on, every visitor message lands directly in that inbox.
   (Messages sent before activation are not delivered, so send a second test.)

> Why a third party? A static GitHub Pages site has no server that can send
> email, and email passwords must never be put in frontend code. FormSubmit
> relays the message securely instead. The form also works without JavaScript
> (it then posts straight to FormSubmit).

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
