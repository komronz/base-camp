# Basecamp — Demo Static Site

This repository contains a simple static site for "Basecamp" — a small online store demo selling hiking clothing and equipment.

Features
- Fixed left navigation with all required pages
- Homepage with large hero image, title, subtitle, CTAs, featured products, and a 1-minute intro video (YouTube embed)
- About, Our Team (5 members with short videos), Clothing and Equipment product pages, Size Guide, Safety, Tips, FAQ, Contact
- Minimal cart using localStorage (client-only demo)
- Clean, minimal UI with blue / gray / metallic / white palette

How to view locally
1. Open `index.html` in your browser (double-click or use `open index.html` on macOS).
2. The site is static — no server required for basic browsing.

Publish to GitHub Pages
1. Initialize git and push to GitHub: run `./basecamp-create.sh` or follow these manual steps:

```bash
git init
git add -A
git commit -m "Initial commit: Basecamp static site"
git remote add origin git@github.com:OWNER/REPO.git
git branch -M main
git push -u origin main
```

2. Enable GitHub Pages in repository Settings -> Pages and choose branch `main` and folder `/ (root)`.

Notes
- The contact form and checkout flow are demos — no backend is included. The cart stores items in browser localStorage.
- Video embeds are placeholders; replace with your YouTube video IDs as needed.

Next steps (suggested)
- Add product detail pages and real asset files
- Hook contact form and checkout to a real backend
- Add accessibility improvements and more tests
