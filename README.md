# Jetrhei B. Rillo — The Grand Line of Engineering

Personal portfolio built with HTML5, CSS3, and vanilla JavaScript.

## Run locally (VS Code + Chrome)
1. Install VS Code and the **Live Server** extension (Ritwick Dey).
2. File → Open Folder → `jetrhei-portfolio`.
3. Right-click `index.html` → **Open with Live Server**.

## Add your content
- Profile photo: save as `assets/profile.jpg` (square crop works best).
- Project and tour photos are optional. Projects use icons, so nothing is required.
- Resume: `assets/resume.pdf`.
- Links: edit the GitHub, LinkedIn, and email links at the bottom of `index.html`.
- Projects and tour text: edit the `projects` and `stops` lists at the top of `script.js`.
- Colors: edit the `:root` variables at the top of `style.css`.

## Upload to GitHub
1. Create an empty repository at github.com (e.g. `jetrhei-portfolio`).
2. In the VS Code terminal:
```
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/jetrhei-portfolio.git
git push -u origin main
```

## Deploy to Vercel
1. Sign in at vercel.com with GitHub.
2. **Add New → Project**, import `jetrhei-portfolio`.
3. Framework Preset: **Other**. Leave build settings empty. Click **Deploy**.
4. Every `git push` redeploys automatically.

## Vercel notes
- `vercel.json` is already included (clean URLs and light caching). No build step is needed.
- Framework Preset: **Other**. Leave Build Command and Output Directory empty.
- After deploying, copy the live link into `business-card/qr-business-card.html` to make your QR.
