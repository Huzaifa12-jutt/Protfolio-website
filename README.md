# Muhammad Huzaifa — Portfolio

Simple, static, frontend-only portfolio. No build step required.

## Files
```
index.html       -> all page content
css/style.css     -> all styling (light + dark theme)
js/script.js      -> all interactivity
images/           -> your photo + illustrations
favicon.svg        -> site icon
netlify.toml       -> deploy config
```

## Deploy to Netlify (easiest way)

1. Go to https://app.netlify.com/drop
2. Drag this whole folder onto the page
3. Done — you'll get a live link in seconds

**Or via Netlify dashboard:**
1. Log in to Netlify → "Add new site" → "Deploy manually"
2. Drag and drop this folder (or the zip, unzipped)
3. Netlify auto-detects `netlify.toml` — no build settings needed

## Contact form

The contact form uses **Netlify Forms** — it works automatically once
deployed on Netlify, no backend needed. Submissions show up in
Site settings → Forms in your Netlify dashboard.

## Editing content later

- Replace `images/profile.png` any time to update your photo.
- Play Store links are placeholders (`href="#"`) in `index.html` —
  search for `fa-google-play` and swap in your real Play Store links.
- Colors/gradients live at the top of `css/style.css` under `:root`.

## Notes
- Dark mode toggle remembers the visitor's choice (saved in their browser).
- Fully responsive: mobile, tablet, desktop.
- No frameworks, no build tools — just HTML/CSS/JS.
